mod commands;
mod models;
mod services;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_store::Builder::default().build())
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_fs::init())
        .setup(|app| {
            if cfg!(debug_assertions) {
                app.handle().plugin(
                    tauri_plugin_log::Builder::default()
                        .level(log::LevelFilter::Info)
                        .build(),
                )?;
            }
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            commands::search::search_beatmaps,
            commands::beatmap::get_beatmap_info,
            commands::download::download_beatmap,
            commands::download::batch_download,
            commands::download::cancel_batch_download,
            commands::settings::load_settings,
            commands::settings::save_settings,
            commands::settings::select_directory,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
