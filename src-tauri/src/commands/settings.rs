use serde::{Deserialize, Serialize};
use tauri_plugin_dialog::DialogExt;
use tauri_plugin_store::StoreExt;

#[derive(Debug, Clone, Serialize, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct AppSettings {
    pub download_dir: String,
    pub concurrency: u32,
    pub default_mode: u32,
    pub default_status: u32,
}

impl Default for AppSettings {
    fn default() -> Self {
        Self {
            download_dir: String::new(),
            concurrency: 3,
            default_mode: 0xFFFFFFFF,
            default_status: 0xFFFFFFFF,
        }
    }
}

#[tauri::command]
pub async fn load_settings(app_handle: tauri::AppHandle) -> Result<AppSettings, String> {
    let store = app_handle
        .store("settings.json")
        .map_err(|e| format!("打开设置存储失败: {}", e))?;

    let settings = AppSettings {
        download_dir: store
            .get("download_dir")
            .and_then(|v| v.as_str().map(|s| s.to_string()))
            .unwrap_or_default(),
        concurrency: store
            .get("concurrency")
            .and_then(|v| v.as_u64())
            .unwrap_or(3) as u32,
        default_mode: store
            .get("default_mode")
            .and_then(|v| v.as_u64())
            .unwrap_or(0xFFFFFFFF) as u32,
        default_status: store
            .get("default_status")
            .and_then(|v| v.as_u64())
            .unwrap_or(0xFFFFFFFF) as u32,
    };

    Ok(settings)
}

#[tauri::command]
pub async fn save_settings(
    app_handle: tauri::AppHandle,
    settings: AppSettings,
) -> Result<(), String> {
    let store = app_handle
        .store("settings.json")
        .map_err(|e| format!("打开设置存储失败: {}", e))?;

    store.set(
        "download_dir",
        serde_json::Value::String(settings.download_dir),
    );
    store.set(
        "concurrency",
        serde_json::Value::Number(settings.concurrency.into()),
    );
    store.set(
        "default_mode",
        serde_json::Value::Number(settings.default_mode.into()),
    );
    store.set(
        "default_status",
        serde_json::Value::Number(settings.default_status.into()),
    );

    store
        .save()
        .map_err(|e| format!("保存设置失败: {}", e))?;

    Ok(())
}

#[tauri::command]
pub async fn select_directory(app_handle: tauri::AppHandle) -> Result<String, String> {
    let result = app_handle
        .dialog()
        .file()
        .blocking_pick_folder();

    match result {
        Some(path) => Ok(path.to_string()),
        None => Err("未选择目录".to_string()),
    }
}
