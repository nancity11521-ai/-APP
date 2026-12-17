/**
 * 手机氛围灯效果设置 - 多场景与多语言交互系统控制器 (DYNAMIC SOUND)
 */

// 1. 七国语言国际化字典 (i18n Dictionary)
const I18N_LOCALES = {
  'zh-CN': {
    page_home: '幻彩脉动',
    page_call: '来电',
    page_notification: '熄屏通知',
    page_charging: '充电',
    page_music: '音乐',
    page_power: '开关机',
    magic_pulse_switch: '幻彩脉动',
    magic_pulse_hint: '在低电量、省电模式、勿扰模式、睡眠模式下幻彩脉动功能不可用',
    active_time: '启用时段',
    active_time_all_day: '全天启用',
    brightness: '亮度',
    scene_party: '派对',
    scene_call: '来电',
    scene_notification: '熄屏通知',
    scene_charging: '充电',
    scene_music: '音乐',
    scene_power: '开关机',
    status_enabled: '已开启',
    status_disabled: '已关闭',
    effective_apps: '生效的应用',
    effect_title: '灯效',
    color_select: '颜色选择',
    effect_breathing: '呼吸',
    effect_pulsing: '脉动',
    effect_streamer: '流光',
    effect_waterflow: '流水',
    effect_color_rhythm: '彩色律动',
    effect_four_color: '四色律动',
    effect_rhythm: '律动',
    color_grass_green: '草绿',
    color_peach_orange: '浅橙',
    color_wine_red: '深酒红',
    color_light_blue_gray: '浅蓝灰',
    color_white: '白色',
    color_dark_green: '深绿',
    color_custom: '自定义',
    charging_duration: '充电显示时长',
    charging_duration_15s: '15秒',
    charging_duration_30s: '30秒',
    charging_duration_1m: '1分钟',
    charging_duration_always: '常亮',
    select_all: '全选',
    apps_notification_title: '生效的应用 (通知)',
    apps_notification_subtitle: '收到通知时氛围灯将闪烁提示',
    apps_music_title: '生效的应用 (音乐)',
    apps_music_subtitle: '播放音乐时氛围灯将跟随节奏律动',
    apps_other_title: '其他',
    apps_other_subtitle: '开启后可选择手机中已下载的其他应用',
    apps_installed_section: '手机中已下载的应用',
    battery_adaptive: '根据电池电量变化',
    in_call_breathing: '通话中呼吸',
    page_active_time: '启用时段',
    active_time_scheduled: '定时启用',
    time_start: '开始',
    time_end: '结束',
    project_label: '项目',
    project_effects_btn: '模式灯效',
    project_effects_modal_title: '模式灯效选择与确认',
    project_effects_modal_subtip: '💡 勾选当前项目在此模式下支持的灯效，仅选中的灯效才会出现在 APP 设置页中供用户选择。',
    effects_all_enabled: '全部启用',
    effects_selected_count: '已选 {n} 项',
    at_least_one_effect: '每个模式请至少保留一种灯效',
    adjust_light_btn: '调整灯位',
    adjust_panel_title: '灯位与尺寸配置',
    light_pos_x: '水平位置 X:',
    light_pos_y: '垂直位置 Y:',
    light_size: '灯圈尺寸:',
    light_ring_width: '灯的宽度:',
    schematic_scale: '示意图缩放:',
    auto_detect_btn: '智能识别',
    reset_light_btn: '恢复默认',
    delete_project_btn: '删除项目',
    save_done: '✓ 完成',
    click_mockup_tip: '💡 提示：上传新示意图已自动识别；也可直接点击下方示意图精确定位！',
  },
  'en-US': {
    page_home: 'Dynamic Pulse',
    page_call: 'Incoming Call',
    page_notification: 'Screen-off Notification',
    page_charging: 'Charging',
    page_music: 'Music',
    page_power: 'Power On/Off',
    magic_pulse_switch: 'Dynamic Pulse',
    magic_pulse_hint: 'Dynamic Pulse is unavailable in low battery, power saving, DND, or sleep mode',
    active_time: 'Active Hours',
    active_time_all_day: 'All Day',
    brightness: 'Brightness',
    scene_party: 'Party',
    scene_call: 'Incoming Call',
    scene_notification: 'Screen-off Notification',
    scene_charging: 'Charging',
    scene_music: 'Music',
    scene_power: 'Power On/Off',
    status_enabled: 'Enabled',
    status_disabled: 'Disabled',
    effective_apps: 'Applied Apps',
    effect_title: 'Light Effect',
    color_select: 'Color Selection',
    effect_breathing: 'Breathing',
    effect_pulsing: 'Pulsing',
    effect_streamer: 'Streamer',
    effect_waterflow: 'Water Flow',
    effect_color_rhythm: 'Color Rhythm',
    effect_four_color: '4-Color Rhythm',
    effect_rhythm: 'Rhythm',
    color_grass_green: 'Grass Green',
    color_peach_orange: 'Peach Orange',
    color_wine_red: 'Deep Wine Red',
    color_light_blue_gray: 'Light Blue Gray',
    color_white: 'White',
    color_dark_green: 'Deep Green',
    color_custom: 'Custom',
    charging_duration: 'Charging Display Duration',
    charging_duration_15s: '15s',
    charging_duration_30s: '30s',
    charging_duration_1m: '1m',
    charging_duration_always: 'Always on',
    select_all: 'Select All',
    apps_notification_title: 'Active Apps (Notifications)',
    apps_notification_subtitle: 'Ambient light flashes when notifications arrive',
    apps_music_title: 'Active Apps (Music)',
    apps_music_subtitle: 'Ambient light pulses with music playback',
    apps_other_title: 'Other',
    apps_other_subtitle: 'Enable to choose other downloaded apps on your phone',
    apps_installed_section: 'Downloaded Apps on Phone',
    battery_adaptive: 'Adaptive to Battery Level',
    in_call_breathing: 'Breathe During Call',
    page_active_time: 'Active Schedule',
    active_time_scheduled: 'Scheduled',
    time_start: 'Start',
    time_end: 'End',
    project_label: 'Project',
    project_effects_btn: 'Mode Effects',
    project_effects_modal_title: 'Mode Effects Configuration',
    project_effects_modal_subtip: '💡 Select effects supported by this project. Only checked effects will appear in the APP settings page.',
    effects_all_enabled: 'All Enabled',
    effects_selected_count: '{n} Selected',
    at_least_one_effect: 'Please keep at least one effect for each mode',
    adjust_light_btn: 'Adjust Light',
    adjust_panel_title: 'Light Ring Setup',
    light_pos_x: 'Horizontal X:',
    light_pos_y: 'Vertical Y:',
    light_size: 'Ring Size:',
    light_ring_width: 'Light Width:',
    schematic_scale: 'Scale:',
    auto_detect_btn: 'Auto Detect',
    reset_light_btn: 'Reset',
    delete_project_btn: 'Delete Project',
    save_done: '✓ Done',
    click_mockup_tip: '💡 Tip: Auto-detected on upload; or click schematic to place ring directly!',
  },
  'de-DE': {
    page_home: 'Farbpulsieren',
    page_call: 'Eingehender Anruf',
    page_notification: 'Benachrichtigung bei ausgeschaltetem Bildschirm',
    page_charging: 'Laden',
    page_music: 'Musik',
    page_power: 'Ein-/Ausschalten',
    magic_pulse_switch: 'Farbpulsieren',
    magic_pulse_hint: 'Farbpulsieren ist im Energiespar-, Nicht-Stören- oder Schlafmodus nicht verfügbar',
    active_time: 'Aktive Zeit',
    active_time_all_day: 'Ganztägig',
    brightness: 'Helligkeit',
    scene_party: 'Party',
    scene_call: 'Eingehender Anruf',
    scene_notification: 'Benachrichtigung bei ausgeschaltetem Bildschirm',
    scene_charging: 'Laden',
    scene_music: 'Musik',
    scene_power: 'Ein-/Ausschalten',
    status_enabled: 'Aktiviert',
    status_disabled: 'Deaktiviert',
    effective_apps: 'Angewendete Apps',
    effect_title: 'Lichteffekt',
    color_select: 'Farbauswahl',
    effect_breathing: 'Atmung',
    effect_pulsing: 'Pulsieren',
    effect_streamer: 'Lichtstrom',
    effect_waterflow: 'Fließend',
    effect_color_rhythm: 'Farbrhythmus',
    effect_four_color: '4-Farben-Rhythmus',
    effect_rhythm: 'Rhythmus',
    color_grass_green: 'Grasgrün',
    color_peach_orange: 'Pfirsich-Orange',
    color_wine_red: 'Dunkles Weinrot',
    color_light_blue_gray: 'Helles Blaugrau',
    color_white: 'Weiß',
    color_dark_green: 'Dunkelgrün',
    color_custom: 'Benutzerdefiniert',
    charging_duration: 'Ladeanzeigedauer',
    charging_duration_15s: '15 Sek.',
    charging_duration_30s: '30 Sek.',
    charging_duration_1m: '1 Min.',
    charging_duration_always: 'Immer an',
    select_all: 'Alle auswählen',
    apps_notification_title: 'Aktive Apps (Benachrichtigungen)',
    apps_notification_subtitle: 'Umgebungslicht blinkt bei Benachrichtigungen',
    apps_music_title: 'Aktive Apps (Musik)',
    apps_music_subtitle: 'Umgebungslicht pulsiert zur Musik',
    apps_other_title: 'Sonstige',
    apps_other_subtitle: 'Aktivieren, um weitere installierte Apps auszuwählen',
    apps_installed_section: 'Heruntergeladene Apps',
    battery_adaptive: 'Akkustand-abhängig',
    in_call_breathing: 'Atmen während Anruf',
    page_active_time: 'Aktivierungszeitraum',
    active_time_scheduled: 'Zeitgesteuert',
    time_start: 'Start',
    time_end: 'Ende',
    project_label: 'Projekt',
    project_effects_btn: 'Modus-Effekte',
    project_effects_modal_title: 'Projekt-Lichteffekte bestätigen',
    project_effects_modal_subtip: '💡 Lichteffekte pro Projekt unabhängig auswählen und bestätigen.',
    adjust_light_btn: 'Licht anpassen',
    adjust_panel_title: 'Lichtring & Größe',
    light_pos_x: 'Horizontale X:',
    light_pos_y: 'Vertikale Y:',
    light_size: 'Ringgröße:',
    light_ring_width: 'Lichtbreite:',
    schematic_scale: 'Skalierung:',
    auto_detect_btn: 'Auto-Erkennung',
    reset_light_btn: 'Zurücksetzen',
    delete_project_btn: 'Projekt löschen',
    save_done: '✓ Fertig',
    click_mockup_tip: '💡 Tipp: Automatisch erkannt; oder Schema anklicken!',
  },
  'es-ES': {
    page_home: 'Pulso dinámico',
    page_call: 'Llamada entrante',
    page_notification: 'Notificación con pantalla apagada',
    page_charging: 'Carga',
    page_music: 'Música',
    page_power: 'Encendido/Apagado',
    magic_pulse_switch: 'Pulso dinámico',
    magic_pulse_hint: 'El pulso dinámico no está disponible en batería baja, ahorro de energía, no molestar o modo sueño',
    active_time: 'Horario activo',
    active_time_all_day: 'Todo el día',
    brightness: 'Brillo',
    scene_party: 'Fiesta',
    scene_call: 'Llamada entrante',
    scene_notification: 'Notificación con pantalla apagada',
    scene_charging: 'Carga',
    scene_music: 'Música',
    scene_power: 'Encendido/Apagado',
    status_enabled: 'Activado',
    status_disabled: 'Desactivado',
    effective_apps: 'Aplicaciones activas',
    effect_title: 'Efecto de luz',
    color_select: 'Selección de color',
    effect_breathing: 'Respiración',
    effect_pulsing: 'Pulsación',
    effect_streamer: 'Estela',
    effect_waterflow: 'Flujo continuo',
    effect_color_rhythm: 'Ritmo multicolor',
    effect_four_color: 'Ritmo 4 colores',
    effect_rhythm: 'Ritmo',
    color_grass_green: 'Verde hierba',
    color_peach_orange: 'Naranja melocotón',
    color_wine_red: 'Rojo vino oscuro',
    color_light_blue_gray: 'Gris azulado claro',
    color_white: 'Blanco',
    color_dark_green: 'Verde oscuro',
    color_custom: 'Personalizado',
    charging_duration: 'Duración de pantalla de carga',
    charging_duration_15s: '15 s',
    charging_duration_30s: '30 s',
    charging_duration_1m: '1 min',
    charging_duration_always: 'Siempre encendido',
    select_all: 'Seleccionar todo',
    apps_notification_title: 'Apps activas (Notificaciones)',
    apps_notification_subtitle: 'La luz ambiental parpadea al recibir notificaciones',
    apps_music_title: 'Apps activas (Música)',
    apps_music_subtitle: 'La luz ambiental pulsa con el ritmo de la música',
    apps_other_title: 'Otros',
    apps_other_subtitle: 'Activa para elegir otras apps descargadas en el teléfono',
    apps_installed_section: 'Apps descargadas en el teléfono',
    battery_adaptive: 'Cambiar según nivel de batería',
    in_call_breathing: 'Respiración en llamada',
    page_active_time: 'Horario de activación',
    active_time_scheduled: 'Programado',
    time_start: 'Inicio',
    time_end: 'Fin',
    project_label: 'Proyecto',
    project_effects_btn: 'Efectos de modo',
    project_effects_modal_title: 'Efectos de luz del proyecto',
    project_effects_modal_subtip: '💡 Configura y confirma los efectos para cada modo de forma independiente.',
    adjust_light_btn: 'Ajustar luz',
    adjust_panel_title: 'Configuración de luz',
    light_pos_x: 'Posición X:',
    light_pos_y: 'Posición Y:',
    light_size: 'Tamaño del aro:',
    light_ring_width: 'Ancho de la luz:',
    schematic_scale: 'Escala:',
    auto_detect_btn: 'Detección auto',
    reset_light_btn: 'Restablecer',
    delete_project_btn: 'Eliminar proyecto',
    save_done: '✓ Listo',
    click_mockup_tip: '💡 Consejo: Detectado al subir; ¡o haz clic en el esquema!',
  },
  'ru-RU': {
    page_home: 'Динамический пульс',
    page_call: 'Входящий вызов',
    page_notification: 'Уведомление при выключенном экране',
    page_charging: 'Зарядка',
    page_music: 'Музыка',
    page_power: 'Вкл/Выкл питания',
    magic_pulse_switch: 'Динамический пульс',
    magic_pulse_hint: 'Динамический пульс недоступен при низком заряде, в режиме энергосбережения, «Не беспокоить» или «Сон»',
    active_time: 'Время работы',
    active_time_all_day: 'Весь день',
    brightness: 'Яркость',
    scene_party: 'Вечеринка',
    scene_call: 'Входящий вызов',
    scene_notification: 'Уведомление при выключенном экране',
    scene_charging: 'Зарядка',
    scene_music: 'Музыка',
    scene_power: 'Вкл/Выкл питания',
    status_enabled: 'Включено',
    status_disabled: 'Отключено',
    effective_apps: 'Применяемые приложения',
    effect_title: 'Световой эффект',
    color_select: 'Выбор цвета',
    effect_breathing: 'Дыхание',
    effect_pulsing: 'Пульсация',
    effect_streamer: 'Световой поток',
    effect_waterflow: 'Течение',
    effect_color_rhythm: 'Цветной ритм',
    effect_four_color: '4-цветный ритм',
    effect_rhythm: 'Ритм',
    color_grass_green: 'Травяной зеленый',
    color_peach_orange: 'Персиковый',
    color_wine_red: 'Тёмный винный',
    color_light_blue_gray: 'Светлый серо-голубой',
    color_white: 'Белый',
    color_dark_green: 'Темно-зеленый',
    color_custom: 'Пользовательский',
    charging_duration: 'Время отображения зарядки',
    charging_duration_15s: '15 сек',
    charging_duration_30s: '30 сек',
    charging_duration_1m: '1 мин',
    charging_duration_always: 'Всегда включено',
    select_all: 'Выбрать все',
    apps_notification_title: 'Активные приложения (Уведомления)',
    apps_notification_subtitle: 'Подсветка мигает при получении уведомлений',
    apps_music_title: 'Активные приложения (Музыка)',
    apps_music_subtitle: 'Подсветка пульсирует в такт музыке',
    apps_other_title: 'Другие',
    apps_other_subtitle: 'Включите, чтобы выбрать другие установленные приложения',
    apps_installed_section: 'Установленные приложения',
    battery_adaptive: 'Изменение по уровню заряда',
    in_call_breathing: 'Дыхание во время вызова',
    page_active_time: 'Период активности',
    active_time_scheduled: 'По расписанию',
    time_start: 'Начало',
    time_end: 'Конец',
    project_label: 'Проект',
    project_effects_btn: 'Эффекты режимов',
    project_effects_modal_title: 'Подтверждение эффектов режимов',
    project_effects_modal_subtip: '💡 Выбирайте и подтверждайте эффекты свечения индивидуально для каждого проекта.',
    adjust_light_btn: 'Настройка кольца',
    adjust_panel_title: 'Позиция и размер подсветки',
    light_pos_x: 'Позиция X:',
    light_pos_y: 'Позиция Y:',
    light_size: 'Размер кольца:',
    light_ring_width: 'Ширина кольца:',
    schematic_scale: 'Масштаб:',
    auto_detect_btn: 'Автоопределение',
    reset_light_btn: 'Сбросить',
    delete_project_btn: 'Удалить проект',
    save_done: '✓ Готово',
    click_mockup_tip: '💡 Совет: Нажмите на схему для точного позиционирования!',
  },
  'fr-FR': {
    page_home: 'Pulsation dynamique',
    page_call: 'Appel entrant',
    page_notification: 'Notification écran éteint',
    page_charging: 'Charge',
    page_music: 'Musique',
    page_power: 'Marche/Arrêt',
    magic_pulse_switch: 'Pulsation dynamique',
    magic_pulse_hint: 'Pulsation dynamique indisponible en batterie faible, économie d’énergie, Ne pas déranger ou veille',
    active_time: 'Plage horaire',
    active_time_all_day: 'Toute la journée',
    brightness: 'Luminosité',
    scene_party: 'Fête',
    scene_call: 'Appel entrant',
    scene_notification: 'Notification écran éteint',
    scene_charging: 'Charge',
    scene_music: 'Musique',
    scene_power: 'Marche/Arrêt',
    status_enabled: 'Activé',
    status_disabled: 'Désactivé',
    effective_apps: 'Applications actives',
    effect_title: 'Effet lumineux',
    color_select: 'Sélection de couleur',
    effect_breathing: 'Respiration',
    effect_pulsing: 'Pulsation',
    effect_streamer: 'Filet de lumière',
    effect_waterflow: 'Ruissellement',
    effect_color_rhythm: 'Rythme couleur',
    effect_four_color: 'Rythme 4 couleurs',
    effect_rhythm: 'Rythme',
    color_grass_green: 'Vert herbe',
    color_peach_orange: 'Orange pêche',
    color_wine_red: 'Rouge lie-de-vin',
    color_light_blue_gray: 'Gris bleu clair',
    color_white: 'Blanc',
    color_dark_green: 'Vert foncé',
    color_custom: 'Personnalisé',
    charging_duration: 'Durée d’affichage de charge',
    charging_duration_15s: '15 s',
    charging_duration_30s: '30 s',
    charging_duration_1m: '1 min',
    charging_duration_always: 'Toujours allumé',
    select_all: 'Tout sélectionner',
    apps_notification_title: 'Applications actives (Notifications)',
    apps_notification_subtitle: 'La lumière clignote lors de la réception de notifications',
    apps_music_title: 'Applications actives (Musique)',
    apps_music_subtitle: 'La lumière pulse au rythme de la musique',
    apps_other_title: 'Autres',
    apps_other_subtitle: 'Activez pour choisir d’autres applications téléchargées',
    apps_installed_section: 'Applications téléchargées',
    battery_adaptive: 'Adapter selon niveau de batterie',
    in_call_breathing: 'Respiration pendant l’appel',
    page_active_time: "Période d'activation",
    active_time_scheduled: 'Planifié',
    time_start: 'Début',
    time_end: 'Fin',
    project_label: 'Projet',
    project_effects_btn: 'Effets de mode',
    project_effects_modal_title: 'Effets de mode du projet',
    project_effects_modal_subtip: '💡 Choisissez et confirmez les effets de lumière pour chaque projet séparément.',
    adjust_light_btn: 'Ajuster lumière',
    adjust_panel_title: 'Configuration anneau lumineux',
    light_pos_x: 'Position X :',
    light_pos_y: 'Position Y :',
    light_size: 'Taille anneau :',
    light_ring_width: 'Largeur lumière :',
    schematic_scale: 'Échelle :',
    auto_detect_btn: 'Détection auto',
    reset_light_btn: 'Réinitialiser',
    delete_project_btn: 'Supprimer projet',
    save_done: '✓ Valider',
    click_mockup_tip: '💡 Astuce : Cliquez sur le schéma pour positionner l’anneau !',
  },
  'ja-JP': {
    page_home: 'ダイナミックパルス',
    page_call: '着信',
    page_notification: '画面オフ通知',
    page_charging: '充電',
    page_music: '音楽',
    page_power: '電源オン/オフ',
    magic_pulse_switch: 'ダイナミックパルス',
    magic_pulse_hint: '低バッテリー、省電力、おやすみ、サイレントモード時は利用できません',
    active_time: '有効時間帯',
    active_time_all_day: '終日',
    brightness: '明るさ',
    scene_party: 'パーティー',
    scene_call: '着信',
    scene_notification: '画面オフ通知',
    scene_charging: '充電',
    scene_music: '音楽',
    scene_power: '電源オン/オフ',
    status_enabled: 'オン',
    status_disabled: 'オフ',
    effective_apps: '適用アプリ',
    effect_title: '点灯エフェクト',
    color_select: 'カラー選択',
    effect_breathing: '呼吸',
    effect_pulsing: 'パルス',
    effect_streamer: 'ストリーマー',
    effect_waterflow: '流水',
    effect_color_rhythm: 'カラーリズム',
    effect_four_color: '4色リズム',
    effect_rhythm: 'リズム',
    color_grass_green: 'グラスグリーン',
    color_peach_orange: 'ピーチオレンジ',
    color_wine_red: '深いワインレッド',
    color_light_blue_gray: 'ライトブルーグレー',
    color_white: '白',
    color_dark_green: 'ディープグリーン',
    color_custom: 'カスタム',
    charging_duration: '充電表示時間',
    charging_duration_15s: '15秒',
    charging_duration_30s: '30秒',
    charging_duration_1m: '1分',
    charging_duration_always: '常時点灯',
    select_all: 'すべて選択',
    apps_notification_title: '有効なアプリ (通知)',
    apps_notification_subtitle: '通知受信時にアンビエントライトが点滅します',
    apps_music_title: '有効なアプリ (音楽)',
    apps_music_subtitle: '音楽再生時にリズムに合わせてライトが変化します',
    apps_other_title: 'その他',
    apps_other_subtitle: 'オンにすると端末にダウンロード済みの他アプリを選択できます',
    apps_installed_section: 'ダウンロード済みアプリ',
    battery_adaptive: 'バッテリー残量に連動',
    in_call_breathing: '通話中呼吸',
    page_active_time: '有効時間帯',
    active_time_scheduled: 'スケジュール有効',
    time_start: '開始',
    time_end: '終了',
    project_label: 'プロジェクト',
    project_effects_btn: 'モード効果',
    project_effects_modal_title: 'プロジェクト別効果確認',
    project_effects_modal_subtip: '💡 プロジェクトごとに各モードの発光効果を選択・確定します。',
    adjust_light_btn: 'ライト位置調整',
    adjust_panel_title: 'ライト位置・サイズ設定',
    light_pos_x: '水平位置 X:',
    light_pos_y: '垂直位置 Y:',
    light_size: 'ライトサイズ:',
    light_ring_width: 'ライトの幅:',
    schematic_scale: '縮尺比率:',
    auto_detect_btn: '自動検出',
    reset_light_btn: '初期化',
    delete_project_btn: 'プロジェクト削除',
    save_done: '✓ 完了',
    click_mockup_tip: '💡 ヒント: 図をタップして位置を素早く合わせられます！',
  }
};

// 默认机型各模式灯效方案 (各项目独立选定、确认与持久化)
const DEFAULT_PROJECT_SCENES = {
  'GQ5023': {
    home: {
      enabled: true,
      partyEnabled: true,
      effect: 'color_rhythm',
      color: '#00a838'
    },
    call: {
      enabled: true,
      effect: 'breathing',
      color: '#00e600',
      colorKey: 'color_grass_green',
      inCallBreathe: true,
      inCallColor: '#00e600',
      inCallColorKey: 'color_grass_green'
    },
    notification: {
      enabled: true,
      effect: 'breathing',
      color: '#00e600',
      colorKey: 'color_grass_green'
    },
    charging: {
      enabled: true,
      effect: 'waterflow',
      color: '#00e600',
      colorKey: 'color_grass_green',
      duration: '15s',
      batteryAdaptive: true
    },
    music: {
      enabled: true,
      effect: 'color_rhythm',
      color: '#00e600',
      colorKey: 'color_grass_green',
      fourColorPalette: 3
    },
    power: {
      enabled: true,
      effect: 'pulsing',
      color: '#00a838'
    }
  },
  '3137': {
    home: {
      enabled: true,
      partyEnabled: true,
      effect: 'four_color',
      color: '#00a838'
    },
    call: {
      enabled: true,
      effect: 'pulsing',
      color: '#00e600',
      colorKey: 'color_grass_green',
      inCallBreathe: true,
      inCallColor: '#00e600',
      inCallColorKey: 'color_grass_green'
    },
    notification: {
      enabled: true,
      effect: 'breathing',
      color: '#00e600',
      colorKey: 'color_grass_green'
    },
    charging: {
      enabled: true,
      effect: 'streamer',
      color: '#00e600',
      colorKey: 'color_grass_green',
      duration: '15s',
      batteryAdaptive: true
    },
    music: {
      enabled: true,
      effect: 'breathing',
      color: '#00e600',
      colorKey: 'color_grass_green',
      fourColorPalette: 3
    },
    power: {
      enabled: true,
      effect: 'pulsing',
      color: '#00a838'
    }
  },
  'GQ3135': {
    home: {
      enabled: true,
      partyEnabled: true,
      effect: 'color_rhythm',
      color: '#00a838'
    },
    call: {
      enabled: true,
      effect: 'breathing',
      color: '#00e600',
      colorKey: 'color_grass_green',
      inCallBreathe: true,
      inCallColor: '#00e600',
      inCallColorKey: 'color_grass_green'
    },
    notification: {
      enabled: true,
      effect: 'pulsing',
      color: '#00e600',
      colorKey: 'color_grass_green'
    },
    charging: {
      enabled: true,
      effect: 'waterflow',
      color: '#00e600',
      colorKey: 'color_grass_green',
      duration: '15s',
      batteryAdaptive: true
    },
    music: {
      enabled: true,
      effect: 'color_rhythm',
      color: '#00e600',
      colorKey: 'color_grass_green',
      fourColorPalette: 3
    },
    power: {
      enabled: true,
      effect: 'pulsing',
      color: '#00a838'
    }
  },
  'GQ3136': {
    home: {
      enabled: true,
      partyEnabled: true,
      effect: 'color_rhythm',
      color: '#00a838'
    },
    call: {
      enabled: true,
      effect: 'breathing',
      color: '#00e600',
      colorKey: 'color_grass_green',
      inCallBreathe: true,
      inCallColor: '#00e600',
      inCallColorKey: 'color_grass_green'
    },
    notification: {
      enabled: true,
      effect: 'pulsing',
      color: '#00e600',
      colorKey: 'color_grass_green'
    },
    charging: {
      enabled: true,
      effect: 'waterflow',
      color: '#00e600',
      colorKey: 'color_grass_green',
      duration: '15s',
      batteryAdaptive: true
    },
    music: {
      enabled: true,
      effect: 'color_rhythm',
      color: '#00e600',
      colorKey: 'color_grass_green',
      fourColorPalette: 3
    },
    power: {
      enabled: true,
      effect: 'pulsing',
      color: '#00a838'
    }
  }
};

// 挂载别名方案，确保带 GQ 与不带 GQ 前缀均能 100% 匹配
DEFAULT_PROJECT_SCENES['3135'] = DEFAULT_PROJECT_SCENES['GQ3135'];
DEFAULT_PROJECT_SCENES['3136'] = DEFAULT_PROJECT_SCENES['GQ3136'];
DEFAULT_PROJECT_SCENES['GQ3137'] = DEFAULT_PROJECT_SCENES['3137'];

/**
 * 规范化项目 ID，完美打通带 GQ 前缀与不带 GQ 前缀的机型名称
 * 例如：GQ3135 <=> 3135, GQ3136 <=> 3136, 3137 <=> GQ3137, GQ5023 <=> 5023
 */
function normalizeProjectId(projectId) {
  if (!projectId) return 'GQ5023';
  const str = String(projectId).trim();
  const upper = str.toUpperCase();
  if (upper === 'GQ3135' || upper === '3135') return 'GQ3135';
  if (upper === 'GQ3136' || upper === '3136') return 'GQ3136';
  if (upper === 'GQ3137' || upper === '3137') return '3137';
  if (upper === 'GQ3138' || upper === '3138') return 'GQ3138';
  if (upper === 'GQ6020' || upper === '6020') return 'GQ6020';
  if (upper === 'GQ5023' || upper === '5023') return 'GQ5023';
  return str;
}

const PROJECT_CATEGORY_COLOR_GRADIENT = 'color_gradient';
const PROJECT_CATEGORY_NO_COLOR_GRADIENT = 'no_color_gradient';

function isDefaultNoColorGradientProject(projectId) {
  return /^(?:GQ)?(?:3137|3138)$/i.test(String(projectId || '').trim());
}

function getProjectCategory(projectId = state.currentProject) {
  const normId = normalizeProjectId(projectId);
  const map = state.projectEnabledEffects?.[normId] || state.projectEnabledEffects?.[projectId];
  if (map?.category === PROJECT_CATEGORY_COLOR_GRADIENT || map?.category === PROJECT_CATEGORY_NO_COLOR_GRADIENT) {
    return map.category;
  }
  return isDefaultNoColorGradientProject(projectId)
    ? PROJECT_CATEGORY_NO_COLOR_GRADIENT
    : PROJECT_CATEGORY_COLOR_GRADIENT;
}

function hasColorGradientRhythm(projectId = state.currentProject) {
  return getProjectCategory(projectId) === PROJECT_CATEGORY_COLOR_GRADIENT;
}

function getProjectCategoryLabel(category, lang = state.lang) {
  const isZh = lang === 'zh-CN';
  if (category === PROJECT_CATEGORY_NO_COLOR_GRADIENT) {
    return isZh ? '无彩色渐变律动' : 'Without Color Gradient Rhythm';
  }
  return isZh ? '有彩色渐变律动' : 'With Color Gradient Rhythm';
}

function updateProjectCategoryBadge(projectId = state.currentProject) {
  const badge = document.getElementById('projectCategoryBadge');
  if (!badge) return;
  const category = getProjectCategory(projectId);
  const isColor = category === PROJECT_CATEGORY_COLOR_GRADIENT;
  badge.dataset.category = category;
  badge.classList.toggle('is-color-gradient', isColor);
  badge.classList.toggle('is-no-color-gradient', !isColor);
  badge.textContent = getProjectCategoryLabel(category);
}

// 默认机型灯位与尺寸配置表 (支持多项目独立配置、自动识别与持久化)
function isCapsuleLightProject(projectId) {
  return /^(?:GQ)?6020$/i.test(String(projectId).trim());
}

// Relative to the 6020 line-art image and its purple light track.
const CAPSULE_LIGHT_CONFIG = {
  left: '31.6%', top: '87.1%', width: '12.2%', scale: 1, ringWidth: 25,
  shape: 'capsule'
};

const DEFAULT_PROJECT_LIGHT_CONFIGS = {
  'GQ5023': {
    left: '67.19%',
    top: '45.23%',
    width: '20.63%',
    scale: 1.0,
    ringWidth: 28
  },
  '3137': {
    left: '47.87%',
    top: '43.45%',
    width: '6.71%',
    scale: 1.0,
    ringWidth: 24
  },
  'GQ3135': {
    left: '49.87%',
    top: '50.23%',
    width: '22.85%',
    scale: 1.0,
    ringWidth: 18
  },
  'GQ3136': {
    left: '49.88%',
    top: '48.50%',
    width: '25.95%',
    scale: 1.0,
    ringWidth: 10
  }
};

// 别名配置映射
DEFAULT_PROJECT_LIGHT_CONFIGS['3135'] = DEFAULT_PROJECT_LIGHT_CONFIGS['GQ3135'];
DEFAULT_PROJECT_LIGHT_CONFIGS['3136'] = DEFAULT_PROJECT_LIGHT_CONFIGS['GQ3136'];
DEFAULT_PROJECT_LIGHT_CONFIGS['GQ3137'] = DEFAULT_PROJECT_LIGHT_CONFIGS['3137'];

// 2. 全局应用与场景独立状态
const state = {
  lang: 'zh-CN',
  currentPage: 'home',
  currentProject: 'GQ5023',
  projects: ['GQ5023', '3137', 'GQ3135', 'GQ3136'],
  projectLightConfigs: {},
  projectScenes: {},
  projectEnabledEffects: {},
  isCalibratingLight: false,
  customDiagrams: {},
  globalBrightness: 80,
  activeStyle: 'blue',
  pulseOpt: 'opt_d',
  scenes: JSON.parse(JSON.stringify(DEFAULT_PROJECT_SCENES['GQ5023'])),
  schedule: {
    mode: 'scheduled',
    startTime: '07:00',
    endTime: '23:00'
  },
  effectiveApps: {
    notification: { all: true, items: {} },
    music: { all: true, items: {}, otherEnabled: false, otherItems: {} }
  }
};

const NOTIFICATION_APPS = [
  { id: 'wechat', name: '微信', badge: '微', color: '#07c160' },
  { id: 'qq', name: 'QQ', badge: '企', color: '#12b7f5' },
  { id: 'sms', name: '信息', badge: '信', color: '#34c759' },
  { id: 'phone', name: '电话', badge: '话', color: '#007aff' },
  { id: 'dingtalk', name: '钉钉', badge: '钉', color: '#0089ff' },
  { id: 'feishu', name: '飞书', badge: '飞', color: '#3370ff' },
  { id: 'mail', name: '邮件', badge: '邮', color: '#5856d6' }
];

const MUSIC_APPS = [
  { id: 'soda_music', name: '汽水音乐', badge: '汽', color: '#00f5e6' },
  { id: 'qq_music', name: 'QQ音乐', badge: '音', color: '#31c27c' },
  { id: 'netease_music', name: '网易云音乐', badge: '云', color: '#e60026' },
  { id: 'kugou_music', name: '酷狗音乐', badge: '狗', color: '#00a9ff' },
  { id: 'kuwo_music', name: '酷我音乐', badge: '我', color: '#ff7200' },
  { id: 'apple_music', name: 'Apple Music', badge: '♫', color: '#fc3c44' },
  { id: 'spotify', name: 'Spotify', badge: '◉', color: '#1db954' }
];

const MUSIC_OTHER_INSTALLED_APPS = [
  { id: 'bilibili', name: '哔哩哔哩', badge: 'B', color: '#fb7299' },
  { id: 'douyin', name: '抖音', badge: '抖', color: '#161823' },
  { id: 'ximalaya', name: '喜马拉雅', badge: '喜', color: '#f86442' },
  { id: 'youtube', name: 'YouTube', badge: '▶', color: '#ff0000' },
  { id: 'kuaishou', name: '快手', badge: '快', color: '#ff4906' },
  { id: 'xiaoyuzhou', name: '小宇宙', badge: '宇', color: '#3b82f6' },
  { id: 'wechat_audio', name: '微信', badge: '微', color: '#07c160' },
  { id: 'tiktok', name: 'TikTok', badge: '♪', color: '#111827' }
];

// 3. 初始化
document.addEventListener('DOMContentLoaded', async () => {
  await projectSync.ready;
  const params = new URLSearchParams(window.location.search);
  const usePreviewValues = !projectSync.getItem('ambient_light_project_scenes');
  if (params.has('lang') && I18N_LOCALES[params.get('lang')]) {
    state.lang = params.get('lang');
    const select = document.getElementById('langSelect');
    if (select) select.value = state.lang;
    const desktopSelect = document.getElementById('desktopLangSelect');
    if (desktopSelect) desktopSelect.value = state.lang;
  }

  if (params.has('page') && state.scenes[params.get('page')]) {
    state.currentPage = params.get('page');
  }

  if (usePreviewValues && params.has('brightness')) {
    const b = parseInt(params.get('brightness'), 10);
    if (!isNaN(b) && b >= 20 && b <= 100) {
      state.globalBrightness = b;
    }
  }

  if (usePreviewValues && params.has('master')) {
    const m = params.get('master').toLowerCase();
    if (m === '0' || m === 'false' || m === 'off') {
      state.scenes.home.enabled = false;
      const sw = document.getElementById('switch_master');
      if (sw) sw.checked = false;
    }
  }

  if (usePreviewValues && params.has('adaptive')) {
    const ad = params.get('adaptive').toLowerCase();
    state.scenes.charging.batteryAdaptive = (ad !== '0' && ad !== 'false' && ad !== 'off');
    const adSw = document.getElementById('switch_batteryAdaptive');
    if (adSw) adSw.checked = state.scenes.charging.batteryAdaptive;
  }

  // 初始化项目筛选与各项目专属模式灯效管理系统
  initProjectSystem();

  if (usePreviewValues && params.has('effect')) {
    const ef = params.get('effect');
    if (state.scenes[state.currentPage]) {
      state.scenes[state.currentPage].effect = ef;
    }
  }

  // 初始化各场景的动效和颜色
  initAllScenes();

  // 设置初始页面导航与语言
  navigateTo(state.currentPage);
  if (state.scenes[state.currentPage] && state.scenes[state.currentPage].effect) {
    selectSceneEffect(state.currentPage, state.scenes[state.currentPage].effect);
  }
  updateLanguageDisplay();
  startRealtimeClock();
  setGlobalBrightness(state.globalBrightness);
  toggleMasterPulse(state.scenes.home.enabled);
  refreshAllScenesUI();

  // 绑定所有胶囊滚动容器的双向羽化渐隐监听
  initAllScrollersOverflow();
  setActiveTimeMode(state.schedule.mode);
  projectSync.start();
});

/**
 * 初始化所有场景的初始状态、动效与拾色
 */
function initAllScenes() {
  Object.keys(state.scenes).forEach(sceneId => {
    const scData = state.scenes[sceneId];
    if (scData.effect) {
      applySceneEffectToMockup(sceneId, scData.effect);
    }
    if (scData.color) {
      applyHaloColor(scData.color);
    }
  });
  toggleBatteryAdaptive(state.scenes.charging.batteryAdaptive);
  updateMusicColorModules(state.scenes.music.effect);
}

/**
 * 页面平滑路由切换
 */
function navigateTo(pageId) {
  if (!state.scenes[pageId] && pageId !== 'home' && pageId !== 'active_time') return;
  state.currentPage = pageId;

  // 1. 切换视图显隐
  document.querySelectorAll('.page-view').forEach(view => {
    view.classList.remove('active');
  });
  const targetView = document.getElementById(`view_${pageId}`);
  if (targetView) {
    targetView.classList.add('active');
    targetView.scrollTop = 0;
  }

  // 2. 控制顶部导航栏显隐（主页隐藏导航栏直入硬件模块，二级页面显示返回箭头与标题）
  const navBar = document.getElementById('mainNavBar');
  if (navBar) {
    navBar.style.display = pageId === 'home' ? 'none' : 'flex';
  }
  const btnBack = document.getElementById('btnNavBack');
  if (btnBack) {
    btnBack.style.display = pageId === 'home' ? 'none' : 'flex';
  }

  // 3. 动态更新顶部标题
  const dict = I18N_LOCALES[state.lang] || I18N_LOCALES['zh-CN'];
  const titleElem = document.getElementById('navTitle');
  if (titleElem) {
    titleElem.textContent = dict[`page_${pageId}`] || '幻彩脉动';
  }

  // 4. 同步侧边栏控制台激活按钮
  document.querySelectorAll('.page-picker-toggles .mode-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  const curNavBtn = document.getElementById(`btnNav_${pageId}`);
  if (curNavBtn) curNavBtn.classList.add('active');

  // 5. 更新状态栏胶囊与当前场景的发光环颜色动效
  if (state.scenes[pageId]) {
    const curColor = (pageId === 'charging' && state.scenes.charging.batteryAdaptive)
      ? '#00e600'
      : (state.scenes[pageId].color || '#00e600');
    applyHaloColor(curColor);
    applySceneEffectToMockup(pageId, state.scenes[pageId].effect);
  }

  // 音乐场景专属：更新调色盘显隐
  if (pageId === 'music') {
    updateMusicColorModules(state.scenes.music.effect);
  }
  updateStatusChips();

  // 6. 检查胶囊溢出状态
  setTimeout(() => {
    checkCapsuleOverflowForScene(pageId);
  }, 50);
}

/**
 * 返回到主首页
 */
function goBackToHome() {
  navigateTo('home');
}

// 四色律动专属的 4 组四色调色方案 (每次只显示一个颜色，每熄灭一次换一个颜色)
const FOUR_COLOR_PALETTES = [
  { c1: '#ff69ef', c2: '#63f2ff', c3: '#ffffff', c4: '#fffd63' }, // 配色一：粉、青、白、黄
  { c1: '#63f2ff', c2: '#fffd63', c3: '#ffb063', c4: '#ffffff' }, // 配色二：青、黄、橙、白
  { c1: '#ffb063', c2: '#fffd41', c3: '#2af72e', c4: '#ff5400' }, // 配色三：橙、黄、绿、红
  { c1: '#fffd62', c2: '#ff5f10', c3: '#2dffee', c4: '#2af72e' }  // 配色四：黄、橙红、青、绿
];

/**
 * 选择音乐场景的四色律动专属配色方案 (0..3)
 */
function selectMusicFourColorPalette(index) {
  state.scenes.music.fourColorPalette = index;
  document.querySelectorAll('#fourColorPresets_music .four-color-disc').forEach((btn, idx) => {
    btn.classList.toggle('active', idx === index);
  });
  const pal = FOUR_COLOR_PALETTES[index] || FOUR_COLOR_PALETTES[3];
  const root = document.documentElement;
  root.style.setProperty('--music-c1', pal.c1);
  root.style.setProperty('--music-c2', pal.c2);
  root.style.setProperty('--music-c3', pal.c3);
  root.style.setProperty('--music-c4', pal.c4);
  updateStatusChips();
  saveCurrentProjectScenes();
}

/**
 * 音乐场景：根据当前选中的灯效动态控制颜色选择模块显隐
 * - 彩色律动：不可以选择颜色（隐藏所有调色盘）
 * - 四色律动：展示四色律动专属配色盘（4组扇形色盘）
 * - 呼吸 / 律动：展示与其他场景相同的标准单色颜色选择（6中空环预设 + 拾色大圆盘）
 */
function updateMusicColorModules(effectName) {
  const fourColorMod = document.getElementById('colorModule_music_four_color');
  const singleColorMod = document.getElementById('colorModule_music_single');

  const keepPresets = isCapsuleLightProject(state.currentProject);
  if (effectName === 'color_rhythm') {
    if (fourColorMod) fourColorMod.style.display = 'none';
    if (singleColorMod) singleColorMod.style.display = keepPresets ? 'block' : 'none';
  } else if (effectName === 'four_color') {
    if (fourColorMod) fourColorMod.style.display = 'block';
    if (singleColorMod) singleColorMod.style.display = keepPresets ? 'block' : 'none';
    const pIdx = state.scenes.music.fourColorPalette !== undefined ? state.scenes.music.fourColorPalette : 3;
    selectMusicFourColorPalette(pIdx);
  } else if (effectName === 'breathing' || effectName === 'rhythm') {
    if (fourColorMod) fourColorMod.style.display = 'none';
    if (singleColorMod) singleColorMod.style.display = 'block';
    applyHaloColor(state.scenes.music.color || '#00e600');
  }
}

// 各场景候选的全部专属灯效配置表
const PROJECT_COLOR_PRESETS = [
  ['#00e600', 'color_grass_green'],
  ['#ffa850', 'color_peach_orange'],
  ['#603b44', 'color_wine_red'],
  ['#d8ecfe', 'color_light_blue_gray'],
  ['#ffffff', 'color_white'],
  ['color_rhythm', 'effect_color_rhythm'],
  ['four_color', 'effect_four_color']
];

const REPLACED_COLOR_PRESETS = {
  '#4ca8ff': '#603b44',
  '#00f5e6': '#d8ecfe',
  '#b6c3d5': '#d8ecfe'
};

function getVisibleColorPresets(enabledMap, projectId = state.currentProject) {
  let list;
  if (!Array.isArray(enabledMap.colorPresets)) {
    list = PROJECT_COLOR_PRESETS.map(([id]) => id);
  } else {
    // Lists saved before white was introduced still show the new preset by default.
    const visible = enabledMap.colorPresets.map(id => REPLACED_COLOR_PRESETS[id] || id);
    list = enabledMap.colorPresetsVersion === 2 ? visible : [...visible, '#ffffff'];
  }
  return hasColorGradientRhythm(projectId)
    ? list
    : list.filter(id => id !== 'color_rhythm');
}

function getSceneCandidateEffects(sceneId, projectId = state.currentProject) {
  const candidates = SCENE_ALL_CANDIDATE_EFFECTS[sceneId] || [];
  return hasColorGradientRhythm(projectId)
    ? candidates
    : candidates.filter(eff => eff !== 'color_rhythm');
}

function updateProjectColorVisibility(enabledMap) {
  const visible = getVisibleColorPresets(enabledMap);
  document.querySelectorAll('.color-presets-row[id$="_main"]').forEach(row => {
    let hasSingle = false;
    let hasMulti = false;
    row.querySelectorAll('.color-ring-btn').forEach(button => {
      const { color, effect } = button.dataset;
      button.hidden = !visible.includes(color || effect);
      if (!button.hidden) {
        hasSingle ||= Boolean(color);
        hasMulti ||= Boolean(effect);
      }
    });
    row.hidden = !hasSingle && !hasMulti;
    const divider = row.querySelector('.color-preset-divider');
    if (divider) divider.hidden = !hasSingle || !hasMulti;
  });
}

const SCENE_ALL_CANDIDATE_EFFECTS = {
  call: ['breathing', 'pulsing'],
  notification: ['breathing', 'pulsing'],
  charging: ['waterflow', 'streamer', 'breathing', 'pulsing'],
  music: ['color_rhythm', 'four_color', 'breathing', 'rhythm'],
  power: ['breathing', 'pulsing']
};

/**
 * 获取指定项目在各场景下启用的灯效列表 (白名单多选)
 */
function getProjectEnabledEffects(projectId) {
  if (!state.projectEnabledEffects) state.projectEnabledEffects = {};
  const normId = normalizeProjectId(projectId);
  if (state.projectEnabledEffects[normId]) {
    return state.projectEnabledEffects[normId];
  }
  if (state.projectEnabledEffects[projectId]) {
    return state.projectEnabledEffects[projectId];
  }
  // 默认全选所有候选灯效（无彩色渐变律动项目默认排除 color_rhythm）
  const category = getProjectCategory(projectId);
  const defaults = JSON.parse(JSON.stringify(SCENE_ALL_CANDIDATE_EFFECTS));
  defaults.category = category;
  if (category === PROJECT_CATEGORY_NO_COLOR_GRADIENT) {
    defaults.music = defaults.music.filter(eff => eff !== 'color_rhythm');
    defaults.colorPresets = PROJECT_COLOR_PRESETS.map(([id]) => id).filter(id => id !== 'color_rhythm');
    defaults.colorPresetsVersion = 2;
  }
  state.projectEnabledEffects[normId] = defaults;
  return defaults;
}

function setProjectCategory(projectId, category) {
  if (category !== PROJECT_CATEGORY_COLOR_GRADIENT && category !== PROJECT_CATEGORY_NO_COLOR_GRADIENT) {
    return;
  }
  const normId = normalizeProjectId(projectId);
  const enabledMap = getProjectEnabledEffects(projectId);
  enabledMap.category = category;

  if (category === PROJECT_CATEGORY_NO_COLOR_GRADIENT) {
    if (Array.isArray(enabledMap.music)) {
      enabledMap.music = enabledMap.music.filter(eff => eff !== 'color_rhythm');
      if (enabledMap.music.length === 0) enabledMap.music = ['breathing', 'rhythm'];
    }
    if (Array.isArray(enabledMap.colorPresets)) {
      enabledMap.colorPresets = getVisibleColorPresets(enabledMap, projectId).filter(id => id !== 'color_rhythm');
      enabledMap.colorPresetsVersion = 2;
    }

    if (normalizeProjectId(state.currentProject) === normId) {
      if (state.scenes.home?.effect === 'color_rhythm') {
        state.scenes.home.effect = state.scenes.home.partyEnabled ? 'four_color' : 'breathing';
      }
      ['call', 'notification', 'charging', 'music', 'power'].forEach(scId => {
        const scData = state.scenes[scId];
        if (!scData) return;
        if (scData.lightPalette === 'color_rhythm') delete scData.lightPalette;
        if (scData.effect === 'color_rhythm') {
          const allowed = (enabledMap[scId] || getSceneCandidateEffects(scId, projectId)).filter(eff => eff !== 'color_rhythm');
          scData.effect = allowed[0] || 'breathing';
        }
      });
      saveCurrentProjectScenes();
    }
  } else {
    const musicList = Array.isArray(enabledMap.music) ? enabledMap.music : [...SCENE_ALL_CANDIDATE_EFFECTS.music];
    if (!musicList.includes('color_rhythm')) {
      musicList.push('color_rhythm');
      const order = SCENE_ALL_CANDIDATE_EFFECTS.music;
      musicList.sort((a, b) => order.indexOf(a) - order.indexOf(b));
    }
    enabledMap.music = musicList;
    if (Array.isArray(enabledMap.colorPresets) && !enabledMap.colorPresets.includes('color_rhythm')) {
      enabledMap.colorPresets = getVisibleColorPresets(enabledMap, projectId);
      if (!enabledMap.colorPresets.includes('color_rhythm')) {
        enabledMap.colorPresets.push('color_rhythm');
      }
      enabledMap.colorPresetsVersion = 2;
    }
  }

  saveProjectEnabledEffects(projectId, enabledMap);
  renderProjectOptions();
  updateProjectCategoryBadge(state.currentProject);
  refreshAllScenesUI();
  updateAllSceneCapsulesVisibility();
  if (isProjectEffectsModalOpen()) {
    renderProjectEffectsModal();
  }
  const isZh = state.lang === 'zh-CN';
  const catLabel = getProjectCategoryLabel(category);
  showUploadToast(isZh ? `已将 [${state.currentProject}] 归类为：${catLabel}` : `Set [${state.currentProject}] category: ${catLabel}`);
}

/**
 * 保存指定项目在各场景下启用的灯效列表
 */
function saveProjectEnabledEffects(projectId, enabledMap) {
  if (!state.projectEnabledEffects) state.projectEnabledEffects = {};
  const normId = normalizeProjectId(projectId);
  state.projectEnabledEffects[projectId] = enabledMap;
  state.projectEnabledEffects[normId] = enabledMap;
  try {
    projectSync.setItem('ambient_light_project_enabled_effects', JSON.stringify(state.projectEnabledEffects));
  } catch (e) {
    console.warn('Failed to save project enabled effects', e);
  }
}

/**
 * 切换指定项目在指定模式下某个灯效的启用状态（多选配置）
 * 选中的灯效才会在 APP 设置页中出现，没选中的不出现
 */
function toggleProjectSceneEffect(sceneId, effectName) {
  const project = state.currentProject;
  const enabledMap = getProjectEnabledEffects(project);
  if (!enabledMap[sceneId]) {
    enabledMap[sceneId] = [...(SCENE_ALL_CANDIDATE_EFFECTS[sceneId] || [])];
  }

  const list = enabledMap[sceneId];
  const idx = list.indexOf(effectName);

  if (idx >= 0) {
    // 试图取消勾选
    // 至少保留一项可用灯效，防止全部取消导致界面空白
    if (list.length <= 1) {
      const isZh = state.lang === 'zh-CN';
      showUploadToast(isZh ? '每个模式请至少保留一种灯效' : 'Please keep at least one effect for each mode');
      return;
    }
    list.splice(idx, 1);
  } else {
    // 勾选启用该灯效
    list.push(effectName);
    // 按候选默认顺序排列保持整洁
    const order = SCENE_ALL_CANDIDATE_EFFECTS[sceneId] || [];
    list.sort((a, b) => order.indexOf(a) - order.indexOf(b));
  }

  saveProjectEnabledEffects(project, enabledMap);

  // 1. 如果当前场景正在生效的灯效被取消了，自动切换到剩余选中的第一个灯效
  const curEffect = state.scenes[sceneId]?.effect;
  if (!list.includes(curEffect)) {
    const nextEffect = list[0];
    selectSceneEffect(sceneId, nextEffect);
  }

  // 2. 联动更新手机 APP 设置页里各场景胶囊按钮的显隐（选中的出现，没选中的不出现）
  updateAllSceneCapsulesVisibility();

  // 3. 重新渲染弹窗列表
  renderProjectEffectsModal();
}

/**
 * 刷新手机 APP 设置页内所有场景的灯效胶囊显隐
 * 严格遵从：用户选中的灯效才会在 APP 设置页出现，没选中的不出现
 */
function updateAllSceneCapsulesVisibility() {
  const project = state.currentProject;
  const enabledMap = getProjectEnabledEffects(project);
  updateProjectColorVisibility(enabledMap);
  const scenes = ['call', 'notification', 'charging', 'music', 'power'];
  const dict = I18N_LOCALES[state.lang] || I18N_LOCALES['zh-CN'];

  scenes.forEach(sceneId => {
    const track = document.getElementById(`capsulesTrack_${sceneId}`);
    if (!track) return;

    const rawAllowed = enabledMap[sceneId] || SCENE_ALL_CANDIDATE_EFFECTS[sceneId] || [];
    let allowed = hasColorGradientRhythm(project)
      ? rawAllowed
      : rawAllowed.filter(eff => eff !== 'color_rhythm');
    if (allowed.length === 0) {
      allowed = getSceneCandidateEffects(sceneId, project);
    }
    const buttons = track.querySelectorAll('.capsule-btn');

    buttons.forEach(btn => {
      const eff = btn.getAttribute('data-effect');
      const isAllowed = allowed.includes(eff);
      // 选中的才在 app 设置页里面出现，没选中的不出现！
      btn.style.display = isAllowed ? '' : 'none';
    });

    // 检查当前场景生效的灯效是否在 allowed 中
    let curEffect = state.scenes[sceneId]?.effect;
    if (!allowed.includes(curEffect) && allowed.length > 0) {
      curEffect = allowed[0];
      state.scenes[sceneId].effect = curEffect;
      applySceneEffectToMockup(sceneId, curEffect);
      if (sceneId === 'music') updateMusicColorModules(curEffect);
      syncSceneColorPresets(sceneId);
    }

    // 保持高亮态与提示文字一致
    buttons.forEach(btn => {
      const isCur = btn.getAttribute('data-effect') === curEffect;
      btn.classList.toggle('active', isCur);
    });

    const hint = document.getElementById(`effectHint_${sceneId}`);
    if (hint && curEffect) {
      hint.textContent = dict[`effect_${curEffect}`] || curEffect;
    }
  });
}

/**
 * 选择各场景的灯效（严格遵循各场景支持的灯效列表，并按项目独立保存与确认）
 */
function selectSceneEffect(sceneId, effectName, fromModal = false) {
  const scData = state.scenes[sceneId];
  if (!scData || !scData.enabled) return;
  if (!hasColorGradientRhythm(state.currentProject) && effectName === 'color_rhythm') {
    return;
  }

  const enabledMap = getProjectEnabledEffects(state.currentProject);
  const allowed = enabledMap[sceneId] || SCENE_ALL_CANDIDATE_EFFECTS[sceneId];
  if (allowed && !allowed.includes(effectName)) {
    return;
  }

  scData.effect = effectName;

  // 同步保存当前项目的模式灯效方案
  saveCurrentProjectScenes();

  // 1. 更新当前场景内胶囊的高亮选中态
  const track = document.getElementById(`capsulesTrack_${sceneId}`);
  if (track) {
    track.querySelectorAll('.capsule-btn').forEach(btn => {
      const isCur = btn.getAttribute('data-effect') === effectName;
      btn.classList.toggle('active', isCur);
      if (isCur && !fromModal) {
        btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    });
  }

  // 2. 更新该场景顶部 DYNAMIC SOUND 设备动效
  applySceneEffectToMockup(sceneId, effectName);

  syncSceneColorPresets(sceneId);

  // 4. 更新提示文案
  const dict = I18N_LOCALES[state.lang] || I18N_LOCALES['zh-CN'];
  const hintElem = document.getElementById(`effectHint_${sceneId}`);
  if (hintElem && dict[`effect_${effectName}`]) {
    hintElem.textContent = dict[`effect_${effectName}`];
  }

  // 5. 音乐场景专属：按动效切换颜色选择区（彩色律动无选色、四色律动展示四色盘、呼吸展示单色盘）
  if (sceneId === 'music') {
    updateMusicColorModules(effectName);
  }

  updateStatusChips();

  // 6. 若模式灯效弹窗已展开，实时刷新弹窗内选中态
  if (isProjectEffectsModalOpen()) {
    renderProjectEffectsModal();
  }

  // 7. 弹出明确的模式灯效确认 Toast
  const sceneName = dict[`scene_${sceneId}`] || dict[`page_${sceneId}`] || sceneId;
  const effectTitle = dict[`effect_${effectName}`] || effectName;
  const confirmMsg = (state.lang === 'zh-CN')
    ? `已确认 [${state.currentProject}] ${sceneName} 灯效为: ${effectTitle}`
    : `Confirmed [${state.currentProject}] ${sceneName} effect: ${effectTitle}`;
  showUploadToast(confirmMsg);
}

/**
 * 应用动效类名到具体场景的设备发光环
 */
function applySceneEffectToMockup(sceneId, effectName) {
  const mockup = document.getElementById(`mockup_${sceneId}`);
  if (!mockup) return;

  mockup.classList.remove(
    'fx-breathing',
    'fx-pulsing',
    'fx-streamer',
    'fx-waterflow',
    'fx-color_rhythm',
    'fx-four_color',
    'fx-rhythm',
    'fx-blinking',
    'fx-off'
  );

  const scData = state.scenes[sceneId];
  if (!scData || !scData.enabled || (sceneId === 'home' && !isWithinActiveTime())) {
    mockup.classList.add('fx-off');
    return;
  }

  let resolvedEffect = effectName;
  if (!hasColorGradientRhythm(state.currentProject) && resolvedEffect === 'color_rhythm') {
    resolvedEffect = (sceneId === 'home' && state.scenes.home?.partyEnabled) ? 'four_color' : 'breathing';
  }

  const resolvedPalette = isCapsuleLightProject(state.currentProject) ? scData.lightPalette || '' : '';
  mockup.dataset.lightPalette = (!hasColorGradientRhythm(state.currentProject) && resolvedPalette === 'color_rhythm')
    ? ''
    : resolvedPalette;
  mockup.classList.add(`fx-${resolvedEffect}`);
}

/**
 * 点击颜色选择中的多色圆环（彩色律动 / 四色律动）
 */
function syncSceneColorPresets(sceneId) {
  const scene = state.scenes[sceneId];
  const row = document.getElementById(`colorPresets_${sceneId}_main`);
  if (!row || !scene) return;
  const palette = isCapsuleLightProject(state.currentProject) ? scene.lightPalette : null;
  const effect = palette || scene.effect;
  const multicolor = effect === 'color_rhythm' || effect === 'four_color';
  row.querySelectorAll('.color-ring-btn').forEach(button => {
    const selected = multicolor ? button.dataset.effect === effect : button.dataset.color === scene.color;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
}

function selectSceneColorRing(sceneId, ringType, subKey = 'main') {
  const scene = state.scenes[sceneId];
  if (!scene?.enabled) return;
  if (ringType === 'rainbow' && !hasColorGradientRhythm(state.currentProject)) return;
  const effect = ringType === 'rainbow' ? 'color_rhythm' : 'four_color';

  if (isCapsuleLightProject(state.currentProject) && sceneId !== 'music') {
    scene.lightPalette = effect;
    applySceneEffectToMockup(sceneId, scene.effect);
    syncSceneColorPresets(sceneId);
    const hint = document.getElementById(`colorHint_${sceneId}_${subKey}`);
    const dict = I18N_LOCALES[state.lang] || I18N_LOCALES['zh-CN'];
    if (hint) hint.textContent = dict[`effect_${effect}`];
    saveCurrentProjectScenes();
    return;
  }

  selectSceneEffect(sceneId, effect);
}

/**
 * 场景内点击纯色中空环预设
 */
function selectSceneColor(sceneId, colorHex, colorKey, subKey = 'main') {
  const scData = state.scenes[sceneId];
  if (!scData) return;

  if (subKey === 'incall') {
    scData.inCallColor = colorHex;
    scData.inCallColorKey = colorKey;
  } else {
    delete scData.lightPalette;
    scData.color = colorHex;
    scData.colorKey = colorKey;
    // 若原先是彩色律动或四色律动，切换到纯色时恢复单色呼吸效果（若支持）或首选允许效果
    if (scData.effect === 'color_rhythm' || scData.effect === 'four_color') {
      const allowed = getProjectEnabledEffects(state.currentProject)[sceneId] || SCENE_ALL_CANDIDATE_EFFECTS[sceneId];
      const fallbackEffect = (allowed && allowed.includes('breathing')) ? 'breathing' : (allowed ? allowed[0] : 'breathing');
      scData.effect = fallbackEffect;
      applySceneEffectToMockup(sceneId, fallbackEffect);
      if (sceneId === 'music') updateMusicColorModules(fallbackEffect);
      const track = document.getElementById(`capsulesTrack_${sceneId}`);
      if (track) {
        track.querySelectorAll('.capsule-btn').forEach(btn => {
          btn.classList.toggle('active', btn.getAttribute('data-effect') === fallbackEffect);
        });
      }
    }
  }

  // 1. 更新预设圆环高亮
  const boxId = `${sceneId}_${subKey}`;
  const presetsRow = document.getElementById(`colorPresets_${boxId}`);
  if (presetsRow) {
    presetsRow.querySelectorAll('.color-ring-btn').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-color') === colorHex);
    });
  }

  // 2. 同步更新色轮把手
  updateWheelThumb(boxId, colorHex);

  // 3. 更新提示文案
  const dict = I18N_LOCALES[state.lang] || I18N_LOCALES['zh-CN'];
  const hint = document.getElementById(`colorHint_${boxId}`);
  if (hint && dict[colorKey]) {
    hint.textContent = dict[colorKey];
  }

  // 4. 应用颜色到发光环及胶囊联动描边
  applyHaloColor(colorHex);
  if (subKey === 'main') {
    applySceneEffectToMockup(sceneId, scData.effect);
    syncSceneColorPresets(sceneId);
  }
  updateStatusChips();
  saveCurrentProjectScenes();
}

/**
 * 在色轮上取色
 */
function pickSceneWheelColor(e, sceneId, subKey = 'main') {
  const scData = state.scenes[sceneId];
  if (!scData) return;

  const boxId = `${sceneId}_${subKey}`;
  const box = document.getElementById(`colorWheel_${boxId}`);
  if (!box) return;

  const rect = box.getBoundingClientRect();
  const clientX = (e.touches && e.touches.length > 0) ? e.touches[0].clientX : e.clientX;
  const clientY = (e.touches && e.touches.length > 0) ? e.touches[0].clientY : e.clientY;
  const x = clientX - rect.left;
  const y = clientY - rect.top;
  const cx = rect.width / 2;
  const cy = rect.height / 2;
  const dx = x - cx;
  const dy = y - cy;
  const dist = Math.hypot(dx, dy);
  const maxRadius = rect.width / 2;

  const clampedDist = Math.min(dist, maxRadius - 2);
  const angleRad = Math.atan2(dy, dx);
  const thumbX = cx + Math.cos(angleRad) * clampedDist;
  const thumbY = cy + Math.sin(angleRad) * clampedDist;

  const thumb = document.getElementById(`wheelThumb_${boxId}`);
  const thumbCore = document.getElementById(`thumbCore_${boxId}`);
  if (thumb) {
    thumb.style.left = `${(thumbX / rect.width) * 100}%`;
    thumb.style.top = `${(thumbY / rect.height) * 100}%`;
  }

  let deg = (angleRad * 180) / Math.PI;
  if (deg < 0) deg += 360;

  const sat = Math.min(1, dist / maxRadius);
  const pickedHex = hslToHex(deg, sat * 100, 50);

  if (subKey === 'incall') {
    scData.inCallColor = pickedHex;
    scData.inCallColorKey = 'color_custom';
  } else {
    delete scData.lightPalette;
    scData.color = pickedHex;
    scData.colorKey = 'color_custom';
    if (scData.effect === 'color_rhythm' || scData.effect === 'four_color') {
      const allowed = getProjectEnabledEffects(state.currentProject)[sceneId] || SCENE_ALL_CANDIDATE_EFFECTS[sceneId];
      const fallbackEffect = (allowed && allowed.includes('breathing')) ? 'breathing' : (allowed ? allowed[0] : 'breathing');
      scData.effect = fallbackEffect;
      applySceneEffectToMockup(sceneId, fallbackEffect);
      if (sceneId === 'music') updateMusicColorModules(fallbackEffect);
      const track = document.getElementById(`capsulesTrack_${sceneId}`);
      if (track) {
        track.querySelectorAll('.capsule-btn').forEach(btn => {
          btn.classList.toggle('active', btn.getAttribute('data-effect') === fallbackEffect);
        });
      }
    }
  }

  if (thumbCore) thumbCore.style.backgroundColor = pickedHex;

  // 联动快捷圆环选中态
  const presetsRow = document.getElementById(`colorPresets_${boxId}`);
  if (presetsRow) {
    presetsRow.querySelectorAll('.color-ring-btn').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-color') === pickedHex);
    });
  }

  const dict = I18N_LOCALES[state.lang] || I18N_LOCALES['zh-CN'];
  const hint = document.getElementById(`colorHint_${boxId}`);
  if (hint) hint.textContent = dict['color_custom'] || '自定义';

  applyHaloColor(pickedHex);
  if (subKey === 'main') {
    applySceneEffectToMockup(sceneId, scData.effect);
    syncSceneColorPresets(sceneId);
  }
  updateStatusChips();
  saveCurrentProjectScenes();
}

function updateWheelThumb(boxId, colorHex) {
  const presetPositions = {
    '#00e600': { left: '35%', top: '90%' },
    '#ffa850': { left: '80%', top: '74%' },
    '#603b44': { left: '66%', top: '44%' },
    '#d8ecfe': { left: '43%', top: '45%' },
    '#ffffff': { left: '50%', top: '50%' }
  };
  const pos = presetPositions[colorHex] || { left: '35%', top: '90%' };
  const thumb = document.getElementById(`wheelThumb_${boxId}`);
  const thumbCore = document.getElementById(`thumbCore_${boxId}`);
  if (thumb) {
    thumb.style.left = pos.left;
    thumb.style.top = pos.top;
  }
  if (thumbCore) {
    thumbCore.style.backgroundColor = colorHex;
  }
}

function parseTimeToMinutes(timeStr) {
  if (typeof timeStr !== 'string') return null;
  const match = /^(\d{1,2}):(\d{2})$/.exec(timeStr.trim());
  if (!match) return null;
  const hours = parseInt(match[1], 10);
  const minutes = parseInt(match[2], 10);
  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) return null;
  return hours * 60 + minutes;
}

function isWithinActiveTime(now = new Date()) {
  if (!state.schedule || state.schedule.mode === 'all_day') return true;
  const startMin = parseTimeToMinutes(state.schedule.startTime);
  const endMin = parseTimeToMinutes(state.schedule.endTime);
  if (startMin === null || endMin === null || startMin === endMin) return true;
  const nowMin = now.getHours() * 60 + now.getMinutes();
  if (startMin < endMin) {
    return nowMin >= startMin && nowMin <= endMin;
  }
  return nowMin >= startMin || nowMin <= endMin;
}

function isHomeControlsActive(now = new Date()) {
  return !!state.scenes.home.enabled && isWithinActiveTime(now);
}

function syncHomeControlsState(now = new Date()) {
  const masterEnabled = !!state.scenes.home.enabled;
  const inActiveTime = isWithinActiveTime(now);
  const controlsEnabled = masterEnabled && inActiveTime;

  const viewHome = document.getElementById('view_home');
  if (viewHome) {
    viewHome.classList.toggle('master-off', !masterEnabled);
    viewHome.classList.toggle('outside-active-time', masterEnabled && !inActiveTime);
  }

  const mockup = document.getElementById('mockup_home');
  const mockupImg = mockup ? mockup.querySelector('.device-clean-img') : null;
  if (mockup) {
    if (!controlsEnabled) {
      mockup.classList.add('fx-off');
    } else {
      const defaultHomeEffect = state.scenes.home.partyEnabled
        ? (hasColorGradientRhythm(state.currentProject) ? 'color_rhythm' : 'four_color')
        : 'breathing';
      applySceneEffectToMockup('home', state.scenes.home.effect || defaultHomeEffect);
    }
  }
  if (mockupImg) {
    mockupImg.src = getProjectMockupSrc('home', !controlsEnabled);
  }

  const partySwitch = document.getElementById('switch_party');
  if (partySwitch) partySwitch.disabled = !controlsEnabled;
  const slider = document.getElementById('homeBrightnessSlider');
  if (slider) slider.disabled = !controlsEnabled;
  document.querySelectorAll('#masterControlledContent .brightness-card-section button').forEach(btn => {
    btn.disabled = !controlsEnabled;
  });
}

/**
 * 幻彩脉动总开关
 * 关闭时：示意图不亮（发光环熄灭 + 切换至未通电物理网罩），其他区域全部置灰并禁用操作
 */
function toggleMasterPulse(checked) {
  state.scenes.home.enabled = checked;
  syncHomeControlsState();
  saveCurrentProjectScenes();
}

/**
 * 启用时段点击拦截（总开关关闭时禁止进入）
 */
function handleActiveTimeRowClick() {
  if (!state.scenes.home.enabled) return;
  navigateTo('active_time');
}

/**
 * 场景行点击拦截（总开关关闭或不在启用时段内禁止进入）
 */
function handleSceneRowClick(sceneId) {
  if (!isHomeControlsActive()) return;
  navigateTo(sceneId);
}

/**
 * 派对模式开关
 */
function togglePartyMode(checked) {
  if (!isHomeControlsActive()) return;
  state.scenes.home.partyEnabled = checked;
  const partyEffect = hasColorGradientRhythm(state.currentProject) ? 'color_rhythm' : 'four_color';
  state.scenes.home.effect = checked ? partyEffect : 'breathing';
  applySceneEffectToMockup('home', state.scenes.home.effect);
  saveCurrentProjectScenes();
}

/**
 * 场景开关切换 (来电, 通知, 充电, 音乐, 开关机)
 */
function toggleSceneSwitch(sceneId, checked) {
  const scData = state.scenes[sceneId];
  if (!scData) return;
  scData.enabled = checked;

  // 更新首页状态指示文案
  const dict = I18N_LOCALES[state.lang] || I18N_LOCALES['zh-CN'];
  const statusElem = document.getElementById(`statusText_${sceneId}`);
  if (statusElem) {
    statusElem.textContent = checked ? (dict['status_enabled'] || '已开启') : (dict['status_disabled'] || '已关闭');
  }

  // 更新当前页面设备环状态
  const mockup = document.getElementById(`mockup_${sceneId}`);
  const mockupImg = mockup ? mockup.querySelector('.device-clean-img') : null;
  if (mockup) {
    if (!checked) {
      mockup.classList.add('fx-off');
      if (mockupImg) mockupImg.src = getProjectMockupSrc(sceneId, true);
    } else {
      mockup.classList.remove('fx-off');
      if (mockupImg) mockupImg.src = getProjectMockupSrc(sceneId, false);
      applySceneEffectToMockup(sceneId, scData.effect);
    }
  }

  // 若为来电场景，当来电开关关闭时禁用通话中呼吸
  if (sceneId === 'call') {
    const inCallSw = document.getElementById('switch_inCallBreathe');
    const inCallRow = document.getElementById('row_inCallBreathe');
    if (inCallSw) inCallSw.disabled = !checked;
    if (inCallRow) {
      inCallRow.style.opacity = checked ? '1' : '0.4';
      inCallRow.style.pointerEvents = checked ? 'auto' : 'none';
    }
  }
  saveCurrentProjectScenes();
}

function toggleInCallBreathe(checked) {
  state.scenes.call.inCallBreathe = checked;
  saveCurrentProjectScenes();
}

function toggleBatteryAdaptive(checked) {
  state.scenes.charging.batteryAdaptive = checked;
  const colorModule = document.getElementById('colorModule_charging');
  if (colorModule) {
    colorModule.style.display = checked ? 'none' : 'block';
  }
  if (checked) {
    applyHaloColor('#00e600');
  } else {
    applyHaloColor(state.scenes.charging.color || '#00e600');
  }
  updateStatusChips();
  saveCurrentProjectScenes();
}

/**
 * 全局亮度调节（线条实时跟随 + 顶部灯光亮度和光晕毫秒级实时驱动）
 */
function handleBrightnessInput(val) {
  if (!isHomeControlsActive()) return;
  const num = parseFloat(val);
  state.globalBrightness = Math.round(num);

  const fillLine = document.getElementById('sliderFillLine');
  if (fillLine) {
    fillLine.style.transition = 'none';
  }

  updateSliderTrackLine(num);
  applyHaloBrightness(num);
  updateStatusChips();
}

/**
 * 释放滑块时吸附到最近的 5 档档位 (20%, 40%, 60%, 80%, 100%)
 */
function handleBrightnessChange(val) {
  if (!isHomeControlsActive()) return;
  const num = parseFloat(val);
  const nearest = Math.max(20, Math.min(100, Math.round(num / 20) * 20));

  const fillLine = document.getElementById('sliderFillLine');
  if (fillLine) {
    fillLine.style.transition = 'width 0.2s cubic-bezier(0.2, 0, 0.2, 1)';
  }

  setBrightnessGear(nearest);
}

/**
 * 档位设定（点击太阳图标或吸附归位）
 */
function setBrightnessGear(val) {
  if (!isHomeControlsActive()) return;
  const num = Math.max(20, Math.min(100, parseInt(val, 10)));
  state.globalBrightness = num;

  const slider = document.getElementById('homeBrightnessSlider');
  if (slider) {
    slider.value = num;
  }

  const fillLine = document.getElementById('sliderFillLine');
  if (fillLine) {
    fillLine.style.transition = 'width 0.2s cubic-bezier(0.2, 0, 0.2, 1)';
  }

  updateSliderTrackLine(num);
  applyHaloBrightness(num);
  updateStatusChips();
  saveCurrentProjectScenes();
}

function setGlobalBrightness(val) {
  setBrightnessGear(val);
}

/**
 * 更新胶囊滑块蓝色填充线条与圆点状态 (1:1对齐参考图：同心圆钮嵌入蓝色端头)
 */
function updateSliderTrackLine(val) {
  const num = parseFloat(val);
  const ratio = Math.max(0, Math.min(1, (num - 20) / 80));

  const fillLine = document.getElementById('sliderFillLine');
  if (fillLine) {
    // 胶囊高度 24px，圆角半径 12px；白色圆钮直径 12px，两边内边距 6px
    // 最小宽度为 24px (20% 档)，最大为 100% (100% 档)
    fillLine.style.width = `calc(24px + (100% - 24px) * ${ratio})`;
  }
}

/**
 * 驱动顶部发光环真实灯光亮度和范围跟随调节
 */
function applyHaloBrightness(num) {
  const factor = Math.max(0, Math.min(1, (num - 20) / 80)); // 0.0 ~ 1.0

  // 视觉参数阶梯：20% 时微弱柔暗，100% 时高亮炫目漫射
  const brightnessVal = (0.32 + factor * 0.88).toFixed(3); // 0.32 ~ 1.20
  const opacityVal = (0.22 + factor * 0.78).toFixed(3);    // 0.22 ~ 1.00
  const glowScaleVal = (0.65 + factor * 0.55).toFixed(3);  // 0.65 ~ 1.20
  const glowOpacity = (0.20 + factor * 0.80).toFixed(3);   // 0.20 ~ 1.00

  document.documentElement.style.setProperty('--device-halo-brightness', brightnessVal);
  document.documentElement.style.setProperty('--device-halo-opacity', opacityVal);
  document.documentElement.style.setProperty('--device-halo-glow-scale', glowScaleVal);
  document.documentElement.style.setProperty('--brightness-pct', `${Math.round(num)}%`);

  // 直接驱动所有场景的 emitter 与 ambient glow
  document.querySelectorAll('.halo-ring-emitter').forEach(emitter => {
    emitter.style.opacity = opacityVal;
    emitter.style.filter = `brightness(${brightnessVal})`;
  });

  document.querySelectorAll('.halo-ambient-glow').forEach(glow => {
    glow.style.transform = `scale(${glowScaleVal})`;
    glow.style.opacity = glowOpacity;
  });
}

/**
 * 设置全局 CSS 颜色变量（驱动描边随选色动态联动）
 */
function applyHaloColor(hexColor) {
  document.documentElement.style.setProperty('--active-halo-color', hexColor);
  const cleanHex = hexColor.replace('#', '');
  const r = parseInt(cleanHex.substring(0, 2), 16) || 0;
  const g = parseInt(cleanHex.substring(2, 4), 16) || 168;
  const b = parseInt(cleanHex.substring(4, 6), 16) || 56;
  document.documentElement.style.setProperty('--active-halo-rgb', `${r}, ${g}, ${b}`);
}

/**
 * 切换多语言
 */
function switchLanguage(langCode) {
  if (!I18N_LOCALES[langCode]) return;
  state.lang = langCode;

  const desktopSelect = document.getElementById('desktopLangSelect');
  if (desktopSelect) desktopSelect.value = langCode;

  document.querySelectorAll('.sheet-lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === langCode);
  });

  updateLanguageDisplay();
}

/**
 * 移动端语言选择底部抽屉
 */
function toggleLanguageSheet(show) {
  const backdrop = document.getElementById('langModalBackdrop');
  if (!backdrop) return;
  if (show === undefined) {
    show = !backdrop.classList.contains('active');
  }
  if (show) {
    backdrop.style.display = 'flex';
    void backdrop.offsetWidth;
    backdrop.classList.add('active');
  } else {
    backdrop.classList.remove('active');
    setTimeout(() => {
      if (!backdrop.classList.contains('active')) {
        backdrop.style.display = 'none';
      }
    }, 250);
  }
}

function selectAppLanguage(langCode) {
  switchLanguage(langCode);
  toggleLanguageSheet(false);
}

/**
 * 将当前语言应用到所有带 data-i18n 的元素
 */
function updateLanguageDisplay() {
  const dict = I18N_LOCALES[state.lang] || I18N_LOCALES['zh-CN'];
  document.querySelectorAll('[data-i18n]').forEach(elem => {
    const key = elem.getAttribute('data-i18n');
    if (dict[key]) {
      elem.textContent = dict[key];
    }
  });

  // 更新导航栏标题
  const titleElem = document.getElementById('navTitle');
  if (titleElem) {
    titleElem.textContent = dict[`page_${state.currentPage}`] || '幻彩脉动';
  }

  // 更新场景状态已开启/已关闭
  ['call', 'notification', 'charging', 'music', 'power'].forEach(sc => {
    const stElem = document.getElementById(`statusText_${sc}`);
    if (stElem) {
      const isEnabled = state.scenes[sc]?.enabled;
      stElem.textContent = isEnabled ? (dict['status_enabled'] || '已开启') : (dict['status_disabled'] || '已关闭');
    }
  });

  updateStatusChips();
  renderProjectOptions();
  updateProjectCategoryBadge(state.currentProject);
  updateAllSceneCapsulesVisibility();
  if (isProjectEffectsModalOpen()) {
    renderProjectEffectsModal();
  }
  const appsModal = document.getElementById('appsModalBackdrop');
  if (appsModal && appsModal.classList.contains('active')) {
    const title = document.getElementById('appsSheetTitle');
    const sub = document.getElementById('appsSheetSubtitle');
    if (title) title.textContent = dict[`apps_${curAppsType}_title`] || (curAppsType === 'notification' ? '生效的应用 (通知)' : '生效的应用 (音乐)');
    if (sub) sub.textContent = dict[`apps_${curAppsType}_subtitle`] || (curAppsType === 'notification' ? '收到通知时氛围灯将闪烁提示' : '播放音乐时氛围灯将跟随节奏律动');
    renderAppsList(curAppsType);
  }
}

/**
 * 更新左侧控制台的状态胶囊
 */
function updateStatusChips() {
  const dict = I18N_LOCALES[state.lang] || I18N_LOCALES['zh-CN'];
  const curScene = state.scenes[state.currentPage] || state.scenes.home;

  const chipPage = document.getElementById('chipPage');
  if (chipPage) chipPage.textContent = `页面: ${dict['page_' + state.currentPage] || state.currentPage}`;

  const chipEffect = document.getElementById('chipEffect');
  if (chipEffect) chipEffect.textContent = `灯效: ${dict['effect_' + curScene.effect] || curScene.effect || '呼吸'}`;

  const chipColor = document.getElementById('chipColor');
  if (chipColor) chipColor.textContent = `颜色: ${dict[curScene.colorKey] || curScene.color || '深绿'}`;

  const chipBrightness = document.getElementById('chipBrightness');
  if (chipBrightness) chipBrightness.textContent = `亮度: ${state.globalBrightness}%`;
}

/**
 * 监听所有胶囊滚动容器横向滚动事件，动态控制左/右双向羽化渐隐
 */
function initAllScrollersOverflow() {
  ['call', 'notification', 'charging', 'music', 'power'].forEach(sceneId => {
    const track = document.getElementById(`capsulesTrack_${sceneId}`);
    if (track) {
      track.addEventListener('scroll', () => {
        checkCapsuleOverflowForScene(sceneId);
      }, { passive: true });
    }
  });
}

function checkCapsuleOverflowForScene(sceneId) {
  const scroller = document.getElementById(`capsulesWrap_${sceneId}`);
  const track = document.getElementById(`capsulesTrack_${sceneId}`);
  if (!scroller || !track) return;

  const scrollLeft = track.scrollLeft;
  const maxScroll = track.scrollWidth - track.clientWidth;
  const hasOverflow = maxScroll > 2;

  scroller.classList.toggle('has-overflow', hasOverflow);
  scroller.classList.toggle('mask-left', hasOverflow && scrollLeft > 3);
  scroller.classList.toggle('mask-right', hasOverflow && scrollLeft < maxScroll - 3);
}

/**
 * 实时更新状态栏时间
 */
function startRealtimeClock() {
  const timeElem = document.getElementById('statusTime');
  const update = () => {
    const now = new Date();
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    if (timeElem) timeElem.textContent = `${h}:${m}`;
    syncHomeControlsState(now);
  };
  update();
  setInterval(update, 30000);
}

/**
 * HSL 转 HEX 工具函数
 */
function hslToHex(h, s, l) {
  l /= 100;
  const a = (s * Math.min(l, 1 - l)) / 100;
  const f = n => {
    const k = (n + h / 30) % 12;
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color).toString(16).padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}

/**
 * 启用时段设置：切换全天启用 / 定时启用
 */
function setActiveTimeMode(mode) {
  state.schedule.mode = mode;
  const radioAllDay = document.getElementById('radio_all_day');
  const radioSched = document.getElementById('radio_scheduled');
  if (radioAllDay) radioAllDay.checked = (mode === 'all_day');
  if (radioSched) radioSched.checked = (mode === 'scheduled');

  const cardPicker = document.getElementById('card_time_picker');
  if (cardPicker) {
    cardPicker.style.display = (mode === 'scheduled') ? 'block' : 'none';
  }

  updateActiveTimeSummary();
  syncHomeControlsState();
  saveCurrentProjectScenes();
}

/**
 * 触发时间修改
 */
function triggerTimeEdit(type) {
  const input = document.getElementById(`input_${type}_time`);
  if (!input) return;
  if (input.showPicker) {
    input.showPicker();
  } else {
    input.focus();
    input.click();
  }
}

/**
 * 更新设定的时间数值
 */
function updateScheduledTime(type, val) {
  if (!val) return;
  if (type === 'start') {
    state.schedule.startTime = val;
    const txt = document.getElementById('text_start_time');
    if (txt) txt.textContent = val;
  } else {
    state.schedule.endTime = val;
    const txt = document.getElementById('text_end_time');
    if (txt) txt.textContent = val;
  }
  updateActiveTimeSummary();
  syncHomeControlsState();
  saveCurrentProjectScenes();
}

/**
 * 同步主首页上的启用时段摘要文案
 */
function updateActiveTimeSummary() {
  const summaryElem = document.getElementById('homeActiveTimeSummary');
  if (!summaryElem) return;
  const dict = I18N_LOCALES[state.lang] || I18N_LOCALES['zh-CN'];
  if (state.schedule.mode === 'all_day') {
    summaryElem.textContent = dict['active_time_all_day'] || '全天启用';
  } else {
    summaryElem.textContent = `${state.schedule.startTime} - ${state.schedule.endTime}`;
  }
}

/**
 * 充电显示时长抽屉控制与选定
 */
function openChargingDurationSheet() {
  toggleDurationSheet(true);
}

function toggleDurationSheet(show) {
  const el = document.getElementById('durationModalBackdrop');
  if (el) el.classList.toggle('active', !!show);
}

function selectChargingDuration(durKey) {
  state.scenes.charging.duration = durKey;
  ['15s', '30s', '1m', 'always'].forEach(k => {
    const opt = document.getElementById(`opt_duration_${k}`);
    if (opt) opt.classList.toggle('active', k === durKey);
  });
  const dict = I18N_LOCALES[state.lang] || I18N_LOCALES['zh-CN'];
  const statusElem = document.getElementById('statusText_charging_duration');
  if (statusElem) {
    statusElem.setAttribute('data-i18n', `charging_duration_${durKey}`);
    statusElem.textContent = dict[`charging_duration_${durKey}`] || durKey;
  }
  toggleDurationSheet(false);
  saveCurrentProjectScenes();
}

/**
 * 生效应用列表抽屉控制与交互
 */
let curAppsType = 'notification';

function openEffectiveAppsSheet(type) {
  curAppsType = type;
  const dict = I18N_LOCALES[state.lang] || I18N_LOCALES['zh-CN'];
  const title = document.getElementById('appsSheetTitle');
  const sub = document.getElementById('appsSheetSubtitle');
  if (title) title.textContent = dict[`apps_${type}_title`] || (type === 'notification' ? '生效的应用 (通知)' : '生效的应用 (音乐)');
  if (sub) sub.textContent = dict[`apps_${type}_subtitle`] || (type === 'notification' ? '收到通知时氛围灯将闪烁提示' : '播放音乐时氛围灯将跟随节奏律动');

  renderAppsList(type);
  toggleAppsSheet(true);
}

function toggleAppsSheet(show) {
  const el = document.getElementById('appsModalBackdrop');
  if (el) el.classList.toggle('active', !!show);
}

function ensureMusicOtherAppsState(appState) {
  if (!appState.items || typeof appState.items !== 'object') appState.items = {};
  if (typeof appState.otherEnabled !== 'boolean') appState.otherEnabled = false;
  if (!appState.otherItems || typeof appState.otherItems !== 'object') appState.otherItems = {};
}

function syncSelectAllAppsState(type) {
  const apps = type === 'notification' ? NOTIFICATION_APPS : MUSIC_APPS;
  const appState = state.effectiveApps[type];
  ensureMusicOtherAppsState(appState);
  let allChecked = apps.every(a => appState.items[a.id] !== false);
  if (type === 'music' && appState.otherEnabled) {
    allChecked = allChecked && MUSIC_OTHER_INSTALLED_APPS.every(a => appState.otherItems[a.id] === true);
  }
  appState.all = allChecked;
  const allSw = document.getElementById('switch_apps_select_all');
  if (allSw) allSw.checked = allChecked;
}

function renderAppsList(type) {
  const container = document.getElementById('appsListContainer');
  if (!container) return;
  const dict = I18N_LOCALES[state.lang] || I18N_LOCALES['zh-CN'];
  const apps = type === 'notification' ? NOTIFICATION_APPS : MUSIC_APPS;
  const appState = state.effectiveApps[type];
  ensureMusicOtherAppsState(appState);

  let html = apps.map(app => {
    const isChecked = appState.items[app.id] !== false;
    return `
      <div class="app-item-row">
        <div class="app-item-left">
          <div class="app-icon-badge" style="background-color: ${app.color};">${app.badge}</div>
          <span class="app-name">${app.name}</span>
        </div>
        <label class="switch-toggle">
          <input type="checkbox" id="switch_app_${app.id}" ${isChecked ? 'checked' : ''} onchange="toggleAppItem('${type}', '${app.id}', this.checked)">
          <span class="toggle-slider"></span>
        </label>
      </div>
    `;
  }).join('');

  if (type === 'music') {
    const otherTitle = dict.apps_other_title || '其他';
    const otherSubtitle = dict.apps_other_subtitle || '开启后可选择手机中已下载的其他应用';
    const installedSectionTitle = dict.apps_installed_section || '手机中已下载的应用';
    html += `
      <div class="app-item-row app-other-toggle-row">
        <div class="app-item-left">
          <div class="app-icon-badge" style="background-color: #64748b;">···</div>
          <div class="app-name-group">
            <span class="app-name">${otherTitle}</span>
            <span class="app-sub-desc">${otherSubtitle}</span>
          </div>
        </div>
        <label class="switch-toggle">
          <input type="checkbox" id="switch_app_music_other" ${appState.otherEnabled ? 'checked' : ''} onchange="toggleMusicOtherApps(this.checked)">
          <span class="toggle-slider"></span>
        </label>
      </div>
    `;

    if (appState.otherEnabled) {
      const otherItemsHtml = MUSIC_OTHER_INSTALLED_APPS.map(app => {
        const isChecked = appState.otherItems[app.id] === true;
        return `
          <div class="app-item-row">
            <div class="app-item-left">
              <div class="app-icon-badge" style="background-color: ${app.color};">${app.badge}</div>
              <span class="app-name">${app.name}</span>
            </div>
            <label class="switch-toggle">
              <input type="checkbox" id="switch_other_app_${app.id}" ${isChecked ? 'checked' : ''} onchange="toggleOtherAppItem('${app.id}', this.checked)">
              <span class="toggle-slider"></span>
            </label>
          </div>
        `;
      }).join('');

      html += `
        <div class="other-apps-section" id="musicOtherAppsSection">
          <div class="other-apps-section-title">${installedSectionTitle}</div>
          ${otherItemsHtml}
        </div>
      `;
    }
  }

  container.innerHTML = html;
  syncSelectAllAppsState(type);
}

function toggleAppItem(type, appId, checked) {
  const appState = state.effectiveApps[type];
  ensureMusicOtherAppsState(appState);
  appState.items[appId] = checked;
  syncSelectAllAppsState(type);
  saveCurrentProjectScenes();
}

function toggleMusicOtherApps(checked) {
  const appState = state.effectiveApps.music;
  ensureMusicOtherAppsState(appState);
  appState.otherEnabled = !!checked;
  renderAppsList('music');
  saveCurrentProjectScenes();
  if (appState.otherEnabled) {
    requestAnimationFrame(() => {
      document.getElementById('musicOtherAppsSection')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }
}

function toggleOtherAppItem(appId, checked) {
  const appState = state.effectiveApps.music;
  ensureMusicOtherAppsState(appState);
  appState.otherItems[appId] = !!checked;
  syncSelectAllAppsState('music');
  saveCurrentProjectScenes();
}

function toggleAllApps(checked) {
  const type = curAppsType;
  const appState = state.effectiveApps[type];
  ensureMusicOtherAppsState(appState);
  const apps = type === 'notification' ? NOTIFICATION_APPS : MUSIC_APPS;
  apps.forEach(a => {
    appState.items[a.id] = checked;
    const sw = document.getElementById(`switch_app_${a.id}`);
    if (sw) sw.checked = checked;
  });
  if (type === 'music' && appState.otherEnabled) {
    MUSIC_OTHER_INSTALLED_APPS.forEach(a => {
      appState.otherItems[a.id] = checked;
      const sw = document.getElementById(`switch_other_app_${a.id}`);
      if (sw) sw.checked = checked;
    });
  }
  syncSelectAllAppsState(type);
  saveCurrentProjectScenes();
}

// ==========================================================================
// 项目筛选与示意图管理系统（含发光区域智能识别与可视化微调）
// ==========================================================================

/**
 * 获取指定项目的发光灯位与缩放配置
 */
function getProjectLightConfig(projectId) {
  const normId = normalizeProjectId(projectId);
  if (isCapsuleLightProject(projectId)) {
    const saved = state.projectLightConfigs?.[normId];
    return saved?.shape === 'capsule'
      ? { ...CAPSULE_LIGHT_CONFIG, ...saved }
      : { ...CAPSULE_LIGHT_CONFIG, scale: saved?.scale ?? CAPSULE_LIGHT_CONFIG.scale };
  }
  if (state.projectLightConfigs) {
    if (state.projectLightConfigs[normId]) {
      const cfg = { ...state.projectLightConfigs[normId] };
      if (cfg.ringWidth === undefined) {
        cfg.ringWidth = (normId === '3137') ? 24 : 28;
      }
      return cfg;
    }
    if (state.projectLightConfigs[projectId]) {
      const cfg = { ...state.projectLightConfigs[projectId] };
      if (cfg.ringWidth === undefined) {
        cfg.ringWidth = (projectId === '3137') ? 24 : 28;
      }
      return cfg;
    }
  }
  if (DEFAULT_PROJECT_LIGHT_CONFIGS[normId]) {
    return { ...DEFAULT_PROJECT_LIGHT_CONFIGS[normId] };
  }
  if (DEFAULT_PROJECT_LIGHT_CONFIGS[projectId]) {
    return { ...DEFAULT_PROJECT_LIGHT_CONFIGS[projectId] };
  }
  return {
    left: '50.0%',
    top: '50.0%',
    width: '20.0%',
    scale: 1.0,
    ringWidth: 25
  };
}

/**
 * 保存指定项目的发光灯位与缩放配置
 */
function saveProjectLightConfig(projectId, config) {
  if (isCapsuleLightProject(projectId)) config = { ...config, shape: 'capsule' };
  if (!state.projectLightConfigs) state.projectLightConfigs = {};
  const normId = normalizeProjectId(projectId);
  state.projectLightConfigs[projectId] = { ...config };
  state.projectLightConfigs[normId] = { ...config };
  try {
    projectSync.setItem('ambient_light_project_configs', JSON.stringify(state.projectLightConfigs));
  } catch (e) {
    console.warn('Failed to save project light config', e);
  }
}

/**
 * 将发光区域配置应用到所有场景的发光环与示意图缩放
 */
function applyProjectLightConfig(projectId) {
  const config = getProjectLightConfig(projectId);
  const root = document.documentElement;

  root.style.setProperty('--emitter-left', config.left);
  root.style.setProperty('--emitter-top', config.top);
  root.style.setProperty('--emitter-size', config.width);
  const scaleVal = config.scale !== undefined ? config.scale : 1.0;
  root.style.setProperty('--schematic-scale', scaleVal);

  const ringW = config.ringWidth !== undefined ? parseFloat(config.ringWidth) : 28;
  const outerPct = 94;
  const innerPct = Math.max(10, Math.min(90, outerPct - ringW));
  root.style.setProperty('--emitter-mask-inner', `${innerPct}%`);
  root.style.setProperty('--emitter-mask-outer', `${outerPct}%`);
  root.style.setProperty('--emitter-ring-width', `${ringW}%`);

  const scenes = ['home', 'call', 'notification', 'charging', 'music', 'power'];
  scenes.forEach(s => {
    const emitter = document.getElementById(`haloEmitter_${s}`);
    if (emitter) {
      emitter.classList.toggle('halo-ring-emitter--capsule', config.shape === 'capsule');
      emitter.style.left = config.left;
      emitter.style.top = config.top;
      emitter.style.width = config.width;
    }
    const mockup = document.getElementById(`mockup_${s}`);
    if (mockup) {
      mockup.classList.toggle('device-mockup--3138', /^(?:GQ)?3138$/i.test(String(projectId).trim()));
      mockup.style.transform = `scale(${scaleVal})`;
    }
  });

  syncSlidersWithConfig(config);
}

/**
 * 同步微调控制面板滑块数值与显示标签
 */
function syncSlidersWithConfig(config) {
  const tag = document.getElementById('adjustCurrentProjectTag');
  if (tag) tag.textContent = state.currentProject;

  const numX = parseFloat(config.left) || 50;
  const numY = parseFloat(config.top) || 50;
  const numSize = parseFloat(config.width) || 20;
  const numScale = config.scale !== undefined ? parseFloat(config.scale) : 1.0;
  const numRingWidth = config.ringWidth !== undefined ? parseFloat(config.ringWidth) : 28;

  const sliderX = document.getElementById('sliderLightX');
  const sliderY = document.getElementById('sliderLightY');
  const sliderSize = document.getElementById('sliderLightSize');
  const sliderScale = document.getElementById('sliderLightScale');
  const sliderRingWidth = document.getElementById('sliderLightRingWidth');

  const valX = document.getElementById('valLightX');
  const valY = document.getElementById('valLightY');
  const valSize = document.getElementById('valLightSize');
  const valScale = document.getElementById('valLightScale');
  const valRingWidth = document.getElementById('valLightRingWidth');

  if (sliderX) sliderX.value = numX;
  if (sliderY) sliderY.value = numY;
  if (sliderSize) sliderSize.value = numSize;
  if (sliderScale) sliderScale.value = numScale;
  if (sliderRingWidth) sliderRingWidth.value = numRingWidth;

  if (valX) valX.textContent = `${numX.toFixed(1)}%`;
  if (valY) valY.textContent = `${numY.toFixed(1)}%`;
  if (valSize) valSize.textContent = `${numSize.toFixed(1)}%`;
  if (valScale) valScale.textContent = `${Math.round(numScale * 100)}%`;
  if (valRingWidth) valRingWidth.textContent = `${Math.round(numRingWidth)}%`;
}

/**
 * 展开/收起发光区域与尺寸可视化微调面板
 */
function toggleLightAdjustPanel(forceState) {
  const panel = document.getElementById('lightAdjustPanel');
  const btn = document.getElementById('btnToggleLightAdjust');
  if (!panel) return;

  const isVisible = forceState !== undefined ? forceState : panel.style.display === 'none';
  panel.style.display = isVisible ? 'flex' : 'none';
  if (btn) btn.classList.toggle('active', isVisible);
  state.isCalibratingLight = isVisible;

  if (isVisible) {
    toggleProjectEffectsModal(false);
  }

  document.querySelectorAll('.device-mockup-new').forEach(mockup => {
    mockup.classList.toggle('calibrating-active', isVisible);
  });

  if (isVisible) {
    applyProjectLightConfig(state.currentProject);
  }
}

/**
 * 响应滑块拖动调整发光参数
 */
function handleLightParamChange() {
  const sliderX = document.getElementById('sliderLightX');
  const sliderY = document.getElementById('sliderLightY');
  const sliderSize = document.getElementById('sliderLightSize');
  const sliderScale = document.getElementById('sliderLightScale');
  const sliderRingWidth = document.getElementById('sliderLightRingWidth');

  const numX = parseFloat(sliderX?.value || 50);
  const numY = parseFloat(sliderY?.value || 50);
  const numSize = parseFloat(sliderSize?.value || 20);
  const numScale = parseFloat(sliderScale?.value || 1.0);
  const numRingWidth = parseFloat(sliderRingWidth?.value || 28);

  const config = {
    left: `${numX.toFixed(1)}%`,
    top: `${numY.toFixed(1)}%`,
    width: `${numSize.toFixed(1)}%`,
    scale: numScale,
    ringWidth: numRingWidth
  };

  saveProjectLightConfig(state.currentProject, config);
  applyProjectLightConfig(state.currentProject);
}

/**
 * 重置当前项目的发光参数为默认预置值
 */
function resetCurrentProjectLightConfig() {
  const normId = normalizeProjectId(state.currentProject);
  const defConf = isCapsuleLightProject(state.currentProject)
    ? CAPSULE_LIGHT_CONFIG
    : DEFAULT_PROJECT_LIGHT_CONFIGS[normId] || DEFAULT_PROJECT_LIGHT_CONFIGS[state.currentProject];
  if (defConf) {
    saveProjectLightConfig(state.currentProject, { ...defConf });
  } else {
    saveProjectLightConfig(state.currentProject, {
      left: '50.0%',
      top: '50.0%',
      width: '20.0%',
      scale: 1.0,
      ringWidth: 25
    });
  }
  applyProjectLightConfig(state.currentProject);
  showUploadToast((state.lang === 'zh-CN' ? '已恢复 ' : 'Reset config for ') + state.currentProject + (state.lang === 'zh-CN' ? ' 默认灯位与宽度' : ' default light position & width'));
}

/**
 * 自动识别图片中的彩色发光环中心坐标及外径
 * 基于 Canvas 色度方差扫描与聚类算法
 */
function autoDetectLightRingFromImage(imgElement) {
  try {
    const canvas = document.createElement('canvas');
    const w = imgElement.naturalWidth || imgElement.width;
    const h = imgElement.naturalHeight || imgElement.height;
    if (!w || !h) return null;

    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(imgElement, 0, 0);
    const imgData = ctx.getImageData(0, 0, w, h);
    const data = imgData.data;

    const coloredPts = [];
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const idx = (y * w + x) * 4;
        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];
        const a = data[idx + 3];

        if (a > 40) {
          const maxVal = Math.max(r, g, b);
          const minVal = Math.min(r, g, b);
          const diff = maxVal - minVal;
          // 手机线稿为中性灰黑白，灯环为高饱和彩色像素
          if (diff >= 18) {
            coloredPts.push({ x, y, diff });
          }
        }
      }
    }

    if (coloredPts.length < 8) {
      return null;
    }

    // 聚类提取中心，剔除边缘离散噪点
    let sumX = 0, sumY = 0;
    coloredPts.forEach(pt => {
      sumX += pt.x;
      sumY += pt.y;
    });
    const avgX = sumX / coloredPts.length;
    const avgY = sumY / coloredPts.length;

    let totalDist = 0;
    coloredPts.forEach(pt => {
      totalDist += Math.hypot(pt.x - avgX, pt.y - avgY);
    });
    const avgDist = totalDist / coloredPts.length;
    const inliers = coloredPts.filter(pt => Math.hypot(pt.x - avgX, pt.y - avgY) <= avgDist * 2.2);

    if (inliers.length < 6) return null;

    let minX = Infinity, maxX = -Infinity;
    let minY = Infinity, maxY = -Infinity;
    inliers.forEach(pt => {
      if (pt.x < minX) minX = pt.x;
      if (pt.x > maxX) maxX = pt.x;
      if (pt.y < minY) minY = pt.y;
      if (pt.y > maxY) maxY = pt.y;
    });

    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;
    const diameter = Math.max(maxX - minX + 1, maxY - minY + 1);

    const leftPct = ((cx / w) * 100).toFixed(2) + '%';
    const topPct = ((cy / h) * 100).toFixed(2) + '%';
    const widthPct = ((diameter / w) * 100).toFixed(2) + '%';

    // 估算发光环宽度（环厚度）
    let maxDist = 0, minDist = Infinity;
    inliers.forEach(pt => {
      const d = Math.hypot(pt.x - cx, pt.y - cy);
      if (d > maxDist) maxDist = d;
      if (d < minDist) minDist = d;
    });
    let detectedRingWidth = 25;
    if (maxDist > 4 && minDist < maxDist) {
      const calcW = Math.round((1 - minDist / maxDist) * 94);
      if (calcW >= 6 && calcW <= 50) {
        detectedRingWidth = calcW;
      }
    }

    // 自动将底图中被检测出的彩色标记光圈清洗为中性底色，彻底杜绝“底图印死的光圈 + CSS动态变色光圈”造成重叠双圈
    for (let i = 0; i < inliers.length; i++) {
      const pt = inliers[i];
      const idx = (pt.y * w + pt.x) * 4;
      data[idx] = 40;
      data[idx + 1] = 40;
      data[idx + 2] = 42;
    }
    ctx.putImageData(imgData, 0, 0);
    const cleanedDataUrl = canvas.toDataURL('image/png');

    return {
      left: leftPct,
      top: topPct,
      width: widthPct,
      ringWidth: detectedRingWidth,
      cleanedDataUrl: cleanedDataUrl
    };
  } catch (err) {
    console.warn('Auto detect failed:', err);
    return null;
  }
}

/**
 * 清除图片中自带的高饱和度指示色环，将其转化为中性深色线稿，确保变色时只呈现单一动态光圈
 */
function cleanIndicatorRingsFromImage(dataUrl, callback) {
  if (!dataUrl) return callback(dataUrl);
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = function() {
    const canvas = document.createElement('canvas');
    const w = img.naturalWidth || img.width;
    const h = img.naturalHeight || img.height;
    if (!w || !h) return callback(dataUrl);
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0);
    const imgData = ctx.getImageData(0, 0, w, h);
    const data = imgData.data;
    let modified = false;

    for (let i = 0; i < data.length; i += 4) {
      const a = data[i + 3];
      if (a > 30) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const maxVal = Math.max(r, g, b);
        const minVal = Math.min(r, g, b);
        if (maxVal - minVal > 20) {
          data[i] = 40;
          data[i + 1] = 40;
          data[i + 2] = 42;
          modified = true;
        }
      }
    }

    if (modified) {
      ctx.putImageData(imgData, 0, 0);
      callback(canvas.toDataURL('image/png'));
    } else {
      callback(dataUrl);
    }
  };
  img.onerror = function() {
    callback(dataUrl);
  };
  img.src = dataUrl;
}

/**
 * 触发对当前示意图进行重新智能识别
 */
function autoDetectLightRegionForCurrent() {
  const currentSrc = getProjectMockupSrc(state.currentPage, false);
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = function() {
    const detected = autoDetectLightRingFromImage(img);
    if (detected) {
      const curConf = getProjectLightConfig(state.currentProject);
      curConf.left = detected.left;
      curConf.top = detected.top;
      curConf.width = detected.width;
      if (detected.ringWidth !== undefined) {
        curConf.ringWidth = detected.ringWidth;
      }
      saveProjectLightConfig(state.currentProject, curConf);
      applyProjectLightConfig(state.currentProject);
      showUploadToast((state.lang === 'zh-CN' ? '✨ 智能检测成功: ' : '✨ Auto-detected: ') + `${detected.left}, ${detected.top}`);
    } else {
      showUploadToast(state.lang === 'zh-CN' ? '未能从图中提取到发光圈，可手动点击示意图设定' : 'Could not detect ring. Click on schematic to place');
    }
  };
  img.src = currentSrc;
}

/**
 * 绑定示意图点击直接拾取发光中心点交互
 */
let mockupClickCalibrationWired = false;
function setupMockupClickCalibration() {
  if (mockupClickCalibrationWired) return;
  mockupClickCalibrationWired = true;
  const scenes = ['home', 'call', 'notification', 'charging', 'music', 'power'];
  scenes.forEach(s => {
    const mockup = document.getElementById(`mockup_${s}`);
    if (mockup) {
      mockup.addEventListener('click', function(e) {
        if (!state.isCalibratingLight) return;
        const rect = mockup.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const clickY = e.clientY - rect.top;
        const leftPct = Math.max(0, Math.min(100, (clickX / rect.width) * 100)).toFixed(1) + '%';
        const topPct = Math.max(0, Math.min(100, (clickY / rect.height) * 100)).toFixed(1) + '%';

        const curConf = getProjectLightConfig(state.currentProject);
        curConf.left = leftPct;
        curConf.top = topPct;
        saveProjectLightConfig(state.currentProject, curConf);
        applyProjectLightConfig(state.currentProject);

        showUploadToast((state.lang === 'zh-CN' ? '已定焦灯位中心: ' : 'Light centered: ') + `${leftPct}, ${topPct}`);
      });
    }
  });
}

/**
 * 确保所有注册的项目均具备合法的模式灯效配置
 */
function ensureAllProjectsHaveScenes() {
  if (!state.projectScenes || typeof state.projectScenes !== 'object') {
    state.projectScenes = {};
  }
  ['GQ5023', '3137', 'GQ3135', 'GQ3136'].forEach(id => {
    if (!state.projectScenes[id]) {
      const defScenes = DEFAULT_PROJECT_SCENES[id] || DEFAULT_PROJECT_SCENES['GQ5023'];
      state.projectScenes[id] = JSON.parse(JSON.stringify(defScenes));
    }
  });
  state.projects.forEach(p => {
    if (!state.projectScenes[p]) {
      const norm = normalizeProjectId(p);
      const defScenes = DEFAULT_PROJECT_SCENES[norm] || DEFAULT_PROJECT_SCENES[p] || DEFAULT_PROJECT_SCENES['GQ5023'];
      state.projectScenes[p] = JSON.parse(JSON.stringify(defScenes));
    }
  });
}

/**
 * 载入当前项目的专属各模式灯效与配置
 */
function loadCurrentProjectScenes() {
  ensureAllProjectsHaveScenes();
  const p = state.currentProject;
  const norm = normalizeProjectId(p);
  const curData = state.projectScenes[p] || state.projectScenes[norm];
  if (curData) {
    state.scenes = JSON.parse(JSON.stringify(curData));
    const renamedKeys = {
      color_fog_blue: 'color_wine_red',
      color_cyan_blue: 'color_light_blue_gray'
    };
    for (const scene of Object.values(state.scenes)) {
      for (const [colorField, keyField] of [['color', 'colorKey'], ['inCallColor', 'inCallColorKey']]) {
        const nextKey = renamedKeys[scene[keyField]];
        if (nextKey || scene[keyField] === 'color_light_blue_gray') {
          if (nextKey) scene[keyField] = nextKey;
          scene[colorField] = REPLACED_COLOR_PRESETS[scene[colorField]] || scene[colorField];
        }
      }
    }
  }
}

/**
 * 保存当前项目下所有模式的灯效与状态到 localStorage
 */
function saveCurrentProjectScenes() {
  if (!state.projectScenes) state.projectScenes = {};
  const p = state.currentProject;
  const norm = normalizeProjectId(p);
  const cloned = JSON.parse(JSON.stringify(state.scenes));
  state.projectScenes[p] = cloned;
  state.projectScenes[norm] = cloned;
  state.projectScenes.__global_preferences__ = {
    brightness: state.globalBrightness,
    schedule: state.schedule,
    effectiveApps: state.effectiveApps
  };
  try {
    projectSync.setItem('ambient_light_project_scenes', JSON.stringify(state.projectScenes));
  } catch (e) {
    console.warn('Failed to save project scenes to localStorage', e);
  }
}

/**
 * 刷新所有场景页面的 UI 元素（胶囊选中态、右上角提示文案、示意图动效、选色高亮态等）
 */
function refreshAllScenesUI() {
  const scenes = ['call', 'notification', 'charging', 'music', 'power'];
  const dict = I18N_LOCALES[state.lang] || I18N_LOCALES['zh-CN'];

  scenes.forEach(scId => {
    const scData = state.scenes[scId];
    if (!scData) return;

    // 1. 刷新胶囊选中态
    const track = document.getElementById(`capsulesTrack_${scId}`);
    if (track) {
      track.querySelectorAll('.capsule-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-effect') === scData.effect);
      });
    }

    // 2. 刷新右上角灯效文案提示
    const hintElem = document.getElementById(`effectHint_${scId}`);
    if (hintElem && scData.effect && dict[`effect_${scData.effect}`]) {
      hintElem.textContent = dict[`effect_${scData.effect}`];
    }

    // 3. 刷新该场景示意图动效类名
    applySceneEffectToMockup(scId, scData.effect);

    // 4. 刷新选色盘高亮态
    syncSceneColorPresets(scId);

    // 5. 刷新具体场景特性
    if (scId === 'music') {
      updateMusicColorModules(scData.effect);
    }
    if (scId === 'charging') {
      const adSw = document.getElementById('switch_batteryAdaptive');
      if (adSw) adSw.checked = !!scData.batteryAdaptive;
      toggleBatteryAdaptive(scData.batteryAdaptive);
    }
    if (scId === 'call') {
      const callSw = document.getElementById('switch_inCallBreathe');
      if (callSw) callSw.checked = !!scData.inCallBreathe;
    }
  });

  // 主页动效与颜色
  const partySw = document.getElementById('switch_party');
  if (partySw) partySw.checked = !!state.scenes.home.partyEnabled;
  const defaultHomeEffect = state.scenes.home.partyEnabled
    ? (hasColorGradientRhythm(state.currentProject) ? 'color_rhythm' : 'four_color')
    : 'breathing';
  if (!hasColorGradientRhythm(state.currentProject) && state.scenes.home.effect === 'color_rhythm') {
    state.scenes.home.effect = defaultHomeEffect;
  }
  if (state.currentPage === 'home') {
    const homeEffect = state.scenes.home.effect || defaultHomeEffect;
    applySceneEffectToMockup('home', homeEffect);
    if (state.scenes.home.color) applyHaloColor(state.scenes.home.color);
  } else if (state.scenes[state.currentPage]) {
    applySceneEffectToMockup(state.currentPage, state.scenes[state.currentPage].effect);
    if (state.scenes[state.currentPage].color) applyHaloColor(state.scenes[state.currentPage].color);
  }

  renderProjectOptions();
  updateProjectCategoryBadge(state.currentProject);
  updateAllSceneCapsulesVisibility();
  updateStatusChips();
  syncHomeControlsState();
  if (isProjectEffectsModalOpen()) {
    renderProjectEffectsModal();
  }
  const appsModal = document.getElementById('appsModalBackdrop');
  if (appsModal && appsModal.classList.contains('active')) {
    const title = document.getElementById('appsSheetTitle');
    const sub = document.getElementById('appsSheetSubtitle');
    if (title) title.textContent = dict[`apps_${curAppsType}_title`] || (curAppsType === 'notification' ? '生效的应用 (通知)' : '生效的应用 (音乐)');
    if (sub) sub.textContent = dict[`apps_${curAppsType}_subtitle`] || (curAppsType === 'notification' ? '收到通知时氛围灯将闪烁提示' : '播放音乐时氛围灯将跟随节奏律动');
    renderAppsList(curAppsType);
  }
}

/**
 * 判断模式灯效弹窗是否展开
 */
function isProjectEffectsModalOpen() {
  const modal = document.getElementById('projectEffectsModal');
  return modal && modal.style.display !== 'none';
}

/**
 * 展开/收起项目模式灯效确认弹窗
 */
function toggleProjectEffectsModal(forceState) {
  const modal = document.getElementById('projectEffectsModal');
  const btn = document.getElementById('btnToggleProjectEffects');
  if (!modal) return;

  const isVisible = (forceState !== undefined) ? forceState : (modal.style.display === 'none');
  modal.style.display = isVisible ? 'flex' : 'none';
  if (btn) btn.classList.toggle('active', isVisible);

  if (isVisible) {
    toggleLightAdjustPanel(false);
    renderProjectEffectsModal();
  }
}

/**
 * 渲染项目模式灯效确认弹窗列表 (多选配置：选中的灯效才会在 APP 设置页出现，没选中的不出现)
 */
function renderProjectEffectsModal() {
  const tag = document.getElementById('effectsModalProjectTag');
  if (tag) tag.textContent = state.currentProject;

  const container = document.getElementById('projectEffectsList');
  if (!container) return;

  const dict = I18N_LOCALES[state.lang] || I18N_LOCALES['zh-CN'];
  const modes = [
    { id: 'call', icon: '📞', name: dict.scene_call || '来电' },
    { id: 'notification', icon: '🔔', name: dict.scene_notification || '熄屏通知' },
    { id: 'charging', icon: '⚡', name: dict.scene_charging || '充电' },
    { id: 'music', icon: '🎵', name: dict.scene_music || '音乐' },
    { id: 'power', icon: '⏻', name: dict.scene_power || '开关机' }
  ];

  const enabledMap = getProjectEnabledEffects(state.currentProject);
  const currentCategory = getProjectCategory(state.currentProject);
  const allowColorGradient = currentCategory === PROJECT_CATEGORY_COLOR_GRADIENT;
  container.innerHTML = '';

  const categoryCard = document.createElement('div');
  categoryCard.className = 'effect-mode-card';
  const categoryHeader = document.createElement('div');
  categoryHeader.className = 'effect-mode-header';
  categoryHeader.innerHTML = `
    <div class="effect-mode-title">
      <span>🏷️</span>
      <span>${state.lang === 'zh-CN' ? '项目分类' : 'Project Category'}</span>
    </div>
    <span class="effect-mode-current-tag">${getProjectCategoryLabel(currentCategory)}</span>
  `;
  const categoryChips = document.createElement('div');
  categoryChips.className = 'mode-chips-group';
  [PROJECT_CATEGORY_COLOR_GRADIENT, PROJECT_CATEGORY_NO_COLOR_GRADIENT].forEach(cat => {
    const selected = currentCategory === cat;
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'mode-chip-btn' + (selected ? ' active' : '');
    chip.setAttribute('aria-pressed', String(selected));
    chip.textContent = `${selected ? '✓ ' : ''}${getProjectCategoryLabel(cat)}`;
    chip.onclick = () => setProjectCategory(state.currentProject, cat);
    categoryChips.appendChild(chip);
  });
  categoryCard.append(categoryHeader, categoryChips);
  container.appendChild(categoryCard);

  const paletteCard = document.createElement('div');
  paletteCard.className = 'effect-mode-card';
  const paletteTitle = document.createElement('div');
  paletteTitle.className = 'effect-mode-title';
  paletteTitle.textContent = state.lang === 'zh-CN' ? '页面显示的颜色' : 'Visible color presets';
  const paletteChips = document.createElement('div');
  paletteChips.className = 'mode-chips-group';
  const visible = new Set(getVisibleColorPresets(enabledMap, state.currentProject));
  PROJECT_COLOR_PRESETS.filter(([id]) => allowColorGradient || id !== 'color_rhythm').forEach(([id, labelKey]) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'mode-chip-btn';
    const renderChip = () => {
      const selected = visible.has(id);
      chip.classList.toggle('active', selected);
      chip.setAttribute('aria-pressed', String(selected));
      chip.textContent = `${selected ? '✓ ' : ''}${dict[labelKey] || I18N_LOCALES['en-US'][labelKey]}`;
    };
    chip.onclick = () => {
      if (visible.has(id)) visible.delete(id);
      else visible.add(id);
      enabledMap.colorPresets = [...visible];
      enabledMap.colorPresetsVersion = 2;
      saveProjectEnabledEffects(state.currentProject, enabledMap);
      updateProjectColorVisibility(enabledMap);
      renderChip();
    };
    renderChip();
    paletteChips.appendChild(chip);
  });
  paletteCard.append(paletteTitle, paletteChips);
  container.appendChild(paletteCard);

  modes.forEach(m => {
    const allCandidates = getSceneCandidateEffects(m.id, state.currentProject);
    const rawSelected = enabledMap[m.id] || allCandidates;
    const selectedList = rawSelected.filter(eff => allCandidates.includes(eff));

    // 标签文字：全部启用或已选项详情
    let tagText = '';
    if (selectedList.length === allCandidates.length) {
      tagText = dict.effects_all_enabled || (state.lang === 'zh-CN' ? '全部启用' : 'All Enabled');
    } else {
      const selectedNames = selectedList.map(eff => dict[`effect_${eff}`] || eff).join('、');
      tagText = selectedNames || (dict.effects_selected_count ? dict.effects_selected_count.replace('{n}', selectedList.length) : `已选 ${selectedList.length} 项`);
    }

    const card = document.createElement('div');
    card.className = 'effect-mode-card';

    const header = document.createElement('div');
    header.className = 'effect-mode-header';
    header.innerHTML = `
      <div class="effect-mode-title">
        <span>${m.icon}</span>
        <span>${m.name}</span>
      </div>
      <span class="effect-mode-current-tag">${tagText}</span>
    `;
    card.appendChild(header);

    const chipsGroup = document.createElement('div');
    chipsGroup.className = 'mode-chips-group';

    allCandidates.forEach(eff => {
      const isSelected = selectedList.includes(eff);
      const effName = dict[`effect_${eff}`] || eff;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mode-chip-btn' + (isSelected ? ' active' : '');
      btn.innerHTML = `${isSelected ? '✓ ' : ''}${effName}`;
      btn.title = isSelected ? (state.lang === 'zh-CN' ? '点击在 APP 设置页中隐藏该灯效' : 'Click to hide in APP settings') : (state.lang === 'zh-CN' ? '点击在 APP 设置页中显示该灯效' : 'Click to show in APP settings');
      btn.onclick = () => {
        toggleProjectSceneEffect(m.id, eff);
      };
      chipsGroup.appendChild(btn);
    });

    card.appendChild(chipsGroup);
    container.appendChild(card);
  });
}

/**
 * 确认并关闭项目模式灯效弹窗
 */
function confirmAndCloseProjectEffectsModal() {
  toggleProjectEffectsModal(false);
  const isZh = state.lang === 'zh-CN';
  showUploadToast(isZh ? `已确认并保存 [${state.currentProject}] 模式灯效配置` : `Confirmed and saved mode effects for [${state.currentProject}]`);
}

/**
 * 初始化项目筛选器与示意图缓存
 */
function initProjectSystem() {
  try {
    const savedProjects = projectSync.getItem('ambient_light_projects_list');
    if (savedProjects) {
      const parsed = JSON.parse(savedProjects);
      if (Array.isArray(parsed) && parsed.length > 0) {
        // 自动将历史缓存中的 '3135' 规范化为 'GQ3135'，'3136' 规范化为 'GQ3136'
        const standardized = parsed.map(item => {
          if (item === '3135') return 'GQ3135';
          if (item === '3136') return 'GQ3136';
          return item;
        });
        const merged = Array.from(new Set(['GQ5023', '3137', 'GQ3135', 'GQ3136', ...standardized]));
        state.projects = merged;
      }
    } else {
      state.projects = ['GQ5023', '3137', 'GQ3135', 'GQ3136'];
    }
    const savedCustom = projectSync.getItem('ambient_light_custom_diagrams');
    if (savedCustom) {
      state.customDiagrams = JSON.parse(savedCustom) || {};
    }
    // Preserve uploads from older browsers that stored diagrams under legacy model IDs.
    for (const id of ['3135', '3136']) {
      const canonicalId = normalizeProjectId(id);
      if (state.customDiagrams[id] && !state.customDiagrams[canonicalId]) {
        state.customDiagrams[canonicalId] = state.customDiagrams[id];
      }
    }
    const savedConfigs = projectSync.getItem('ambient_light_project_configs');
    if (savedConfigs) {
      state.projectLightConfigs = JSON.parse(savedConfigs) || {};
    }
    // 校验 3137 配置，若存在老版本缩放或错误尺寸，自动平滑升级为官方超清精准定位
    if (state.projectLightConfigs && state.projectLightConfigs['3137']) {
      const cfg = state.projectLightConfigs['3137'];
      if (cfg.scale === 1.6 || cfg.width === '13.60%' || cfg.left === '44.55%') {
        state.projectLightConfigs['3137'] = { ...DEFAULT_PROJECT_LIGHT_CONFIGS['3137'] };
        try {
          projectSync.setItem('ambient_light_project_configs', JSON.stringify(state.projectLightConfigs));
        } catch (e) {}
      }
    }
    const savedCurrent = projectSync.getItem('ambient_light_current_project');
    if (savedCurrent) {
      const normCur = normalizeProjectId(savedCurrent);
      if (state.projects.includes(normCur)) {
        state.currentProject = normCur;
      } else if (state.projects.includes(savedCurrent)) {
        state.currentProject = savedCurrent;
      }
    }

    // 读取多项目专属模式灯效方案
    const savedProjectScenes = projectSync.getItem('ambient_light_project_scenes');
    if (savedProjectScenes) {
      state.projectScenes = JSON.parse(savedProjectScenes) || {};
      const preferences = state.projectScenes.__global_preferences__;
      if (preferences) {
        if (Number.isFinite(preferences.brightness)) state.globalBrightness = preferences.brightness;
        if (preferences.effectiveApps) state.effectiveApps = preferences.effectiveApps;
        if (preferences.schedule) {
          const nextSchedule = { ...state.schedule, ...preferences.schedule };
          if (nextSchedule.startTime === '14:26' && nextSchedule.endTime === '23:00') {
            nextSchedule.startTime = '07:00';
          }
          state.schedule = nextSchedule;
          for (const type of ['start', 'end']) {
            document.getElementById(`input_${type}_time`).value = state.schedule[`${type}Time`];
            document.getElementById(`text_${type}_time`).textContent = state.schedule[`${type}Time`];
          }
          updateActiveTimeSummary();
        }
      }
    }

    // 读取多项目专属已启用的模式灯效配置 (白名单多选)
    const savedEnabled = projectSync.getItem('ambient_light_project_enabled_effects');
    if (savedEnabled) {
      state.projectEnabledEffects = JSON.parse(savedEnabled) || {};
    }
    // 升级充电模式与音乐模式的候选灯效列表，确保新增的呼吸、脉动和律动能够平滑默认支持
    if (state.projectEnabledEffects) {
      Object.keys(state.projectEnabledEffects).forEach(pId => {
        const pMap = state.projectEnabledEffects[pId];
        if (pMap && pMap.charging) {
          ['breathing', 'pulsing'].forEach(eff => {
            if (!pMap.charging.includes(eff)) {
              pMap.charging.push(eff);
            }
          });
        }
        if (pMap && pMap.music) {
          if (!pMap.music.includes('rhythm')) {
            pMap.music.push('rhythm');
          }
        }
      });
    }
  } catch (e) {
    console.warn('Error reading project storage', e);
  }

  ensureAllProjectsHaveScenes();
  loadCurrentProjectScenes();
  setupNewProjectModal();

  renderProjectOptions();
  updateProjectCategoryBadge(state.currentProject);
  updateResetDiagramButtonVisibility();
  applyProjectLightConfig(state.currentProject);
  updateAllMockupImages();
  setupMockupClickCalibration();
  refreshAllScenesUI();
  updateAllSceneCapsulesVisibility();
}
window.reloadFromProjectSync = initProjectSystem;

let newProjectModalWired = false;
function setupNewProjectModal() {
  if (newProjectModalWired) return;
  const modal = document.getElementById('newProjectModal');
  const form = document.getElementById('newProjectForm');
  const nameInput = document.getElementById('newProjectNameInput');
  const categorySelect = document.getElementById('newProjectCategorySelect');
  const cancelBtn = document.getElementById('btnCancelNewProject');
  if (!modal || !form || !nameInput || !categorySelect || !cancelBtn) return;

  newProjectModalWired = true;
  cancelBtn.addEventListener('click', () => modal.close());
  modal.addEventListener('click', event => {
    if (event.target === modal) modal.close();
  });
  nameInput.addEventListener('input', () => {
    if (isDefaultNoColorGradientProject(nameInput.value)) {
      categorySelect.value = PROJECT_CATEGORY_NO_COLOR_GRADIENT;
    }
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const projectName = nameInput.value.trim();
    if (!projectName) return;
    const category = categorySelect.value;
    modal.close();
    addNewProject(projectName, category);
  });
}

function openNewProjectModal() {
  setupNewProjectModal();
  const modal = document.getElementById('newProjectModal');
  const form = document.getElementById('newProjectForm');
  const nameInput = document.getElementById('newProjectNameInput');
  const categorySelect = document.getElementById('newProjectCategorySelect');
  const isZh = state.lang === 'zh-CN';

  if (!modal || !form || !nameInput || !categorySelect) {
    const newName = prompt(isZh ? '请输入新项目型号名称 (如 GQ5024):' : 'Enter new project model name (e.g. GQ5024):', '');
    if (newName && newName.trim()) {
      addNewProject(newName.trim());
    }
    return;
  }

  form.reset();
  const titleElem = document.getElementById('newProjectModalTitle');
  if (titleElem) titleElem.textContent = isZh ? '新增项目型号' : 'New Project';
  const nameLabel = form.querySelector('label[for="newProjectNameInput"]');
  if (nameLabel) nameLabel.textContent = isZh ? '项目型号名称' : 'Project Name';
  nameInput.placeholder = isZh ? '如 GQ5024' : 'e.g. GQ5024';
  const catLabel = form.querySelector('label[for="newProjectCategorySelect"]');
  if (catLabel) catLabel.textContent = isZh ? '项目分类' : 'Category';
  const optWith = categorySelect.querySelector(`option[value="${PROJECT_CATEGORY_COLOR_GRADIENT}"]`);
  const optWithout = categorySelect.querySelector(`option[value="${PROJECT_CATEGORY_NO_COLOR_GRADIENT}"]`);
  if (optWith) optWith.textContent = getProjectCategoryLabel(PROJECT_CATEGORY_COLOR_GRADIENT);
  if (optWithout) optWithout.textContent = getProjectCategoryLabel(PROJECT_CATEGORY_NO_COLOR_GRADIENT);
  const cancelBtn = document.getElementById('btnCancelNewProject');
  if (cancelBtn) cancelBtn.textContent = isZh ? '取消' : 'Cancel';
  const submitBtn = form.querySelector('button[type="submit"]');
  if (submitBtn) submitBtn.textContent = isZh ? '创建' : 'Create';

  categorySelect.value = PROJECT_CATEGORY_COLOR_GRADIENT;
  modal.showModal();
  requestAnimationFrame(() => nameInput.focus());
}

/**
 * 渲染项目下拉选项列表
 */
function renderProjectOptions() {
  const select = document.getElementById('desktopProjectSelect');
  if (!select) return;
  const currentVal = state.currentProject;
  const isZh = state.lang === 'zh-CN';
  const canEdit = typeof projectSync !== 'undefined' && projectSync.canEdit();
  select.innerHTML = '';

  const groupWithColor = document.createElement('optgroup');
  groupWithColor.label = getProjectCategoryLabel(PROJECT_CATEGORY_COLOR_GRADIENT);

  const groupWithoutColor = document.createElement('optgroup');
  groupWithoutColor.label = getProjectCategoryLabel(PROJECT_CATEGORY_NO_COLOR_GRADIENT);

  state.projects.forEach(p => {
    const opt = document.createElement('option');
    opt.value = p;
    opt.textContent = p;
    if (getProjectCategory(p) === PROJECT_CATEGORY_NO_COLOR_GRADIENT) {
      groupWithoutColor.appendChild(opt);
    } else {
      groupWithColor.appendChild(opt);
    }
  });

  if (groupWithColor.children.length > 0) select.appendChild(groupWithColor);
  if (groupWithoutColor.children.length > 0) select.appendChild(groupWithoutColor);

  const groupActions = document.createElement('optgroup');
  groupActions.label = isZh ? '项目管理' : 'Project Management';

  const optUpload = document.createElement('option');
  optUpload.value = '__upload__';
  optUpload.textContent = isZh ? '📁 更换示意图...' : '📁 Change Diagram...';
  optUpload.disabled = !canEdit;
  groupActions.appendChild(optUpload);

  const optNew = document.createElement('option');
  optNew.value = '__new_project__';
  optNew.textContent = isZh ? '➕ 新增项目型号...' : '➕ New Project...';
  optNew.disabled = !canEdit;
  groupActions.appendChild(optNew);

  if (canEdit) {
    const optDelete = document.createElement('option');
    optDelete.value = '__delete_project__';
    optDelete.textContent = isZh ? '🗑️ 删除当前项目...' : '🗑️ Delete Current Project...';
    optDelete.style.color = '#ef4444';
    groupActions.appendChild(optDelete);
  }

  select.appendChild(groupActions);
  select.value = currentVal;
  updateProjectCategoryBadge(currentVal);
}

/**
 * 响应项目下拉菜单选择变化
 */
function handleProjectDropdownChange(val) {
  const select = document.getElementById('desktopProjectSelect');
  if (val === '__upload__') {
    if (select) select.value = state.currentProject;
    const fileInput = document.getElementById('projectDiagramUploader');
    if (fileInput) fileInput.click();
    return;
  }
  if (val === '__new_project__') {
    if (select) select.value = state.currentProject;
    openNewProjectModal();
    return;
  }
  if (val === '__delete_project__') {
    if (select) select.value = state.currentProject;
    deleteCurrentProject();
    return;
  }
  switchProject(val);
}

/**
 * 删除当前选中的项目型号
 */
function deleteCurrentProject() {
  if (!projectSync.canEdit()) return;
  const p = state.currentProject;
  const isZh = state.lang === 'zh-CN';

  // 1. 防呆保护：至少保留一个项目
  if (!state.projects || state.projects.length <= 1) {
    showUploadToast(isZh ? '至少保留一个项目，无法全部删除' : 'At least one project must remain');
    return;
  }

  // 2. 确认删除弹窗
  const confirmMsg = isZh
    ? `确定要删除项目 [${p}] 吗？\n删除后该项目的示意图、灯位与模式配置将被清除。`
    : `Are you sure you want to delete project [${p}]?\nIts schematic and light configurations will be removed.`;

  if (!confirm(confirmMsg)) {
    return;
  }

  const norm = normalizeProjectId(p);
  const targetIds = Array.from(new Set([p, norm]));

  // 3. 从列表中移除项目（包含别名）
  state.projects = state.projects.filter(item => !targetIds.includes(item));
  if (state.projects.length === 0) {
    state.projects = ['GQ5023'];
  }

  // 4. 清理该项目的相关缓存数据
  targetIds.forEach(id => {
    if (state.customDiagrams) delete state.customDiagrams[id];
    if (state.projectLightConfigs) delete state.projectLightConfigs[id];
    if (state.projectScenes) delete state.projectScenes[id];
    if (state.projectEnabledEffects) delete state.projectEnabledEffects[id];
  });

  // 5. 保存到 localStorage
  try {
    projectSync.setItem('ambient_light_projects_list', JSON.stringify(state.projects));
    projectSync.setItem('ambient_light_custom_diagrams', JSON.stringify(state.customDiagrams));
    projectSync.setItem('ambient_light_project_configs', JSON.stringify(state.projectLightConfigs));
    projectSync.setItem('ambient_light_project_scenes', JSON.stringify(state.projectScenes));
    projectSync.setItem('ambient_light_project_enabled_effects', JSON.stringify(state.projectEnabledEffects));
  } catch (e) {
    console.warn('Failed to update localStorage after deletion', e);
  }

  // 6. 自动切换到剩余项目列表的第一个项目
  const nextProject = state.projects[0];
  switchProject(nextProject);

  // 7. 提示用户
  showUploadToast((isZh ? '已删除项目 ' : 'Deleted project: ') + p);
}

/**
 * 切换当前项目型号
 */
function switchProject(projectId) {
  // 1. 保存前一个项目的各模式配置
  saveCurrentProjectScenes();

  // 2. 切换当前项目
  state.currentProject = projectId;
  try {
    projectSync.setItem('ambient_light_current_project', projectId);
  } catch (e) {}
  const select = document.getElementById('desktopProjectSelect');
  if (select) select.value = projectId;

  // 3. 载入新项目的专属各模式灯效与配置
  loadCurrentProjectScenes();

  // 4. 更新示意图、灯圈物理位置
  updateResetDiagramButtonVisibility();
  applyProjectLightConfig(projectId);
  updateAllMockupImages();

  // 5. 全面刷新所有场景模式的 UI 胶囊选中态、右上角提示文本、Mockup 动效与胶囊显隐
  refreshAllScenesUI();
  updateAllSceneCapsulesVisibility();

  // 6. 如果模式灯效弹窗已展开，实时刷新弹窗
  if (isProjectEffectsModalOpen()) {
    renderProjectEffectsModal();
  }

  // 7. Toast 提示
  const isZh = state.lang === 'zh-CN';
  showUploadToast(isZh ? `已切换至项目 ${projectId}，已载入该项目的专属模式灯效` : `Switched to project ${projectId}, loaded project mode effects`);
}

/**
 * 新增项目型号
 */
function addNewProject(projectName, category) {
  const norm = normalizeProjectId(projectName);
  const targetCategory = (category === PROJECT_CATEGORY_COLOR_GRADIENT || category === PROJECT_CATEGORY_NO_COLOR_GRADIENT)
    ? category
    : (isDefaultNoColorGradientProject(projectName) ? PROJECT_CATEGORY_NO_COLOR_GRADIENT : PROJECT_CATEGORY_COLOR_GRADIENT);

  if (!state.projects.includes(projectName)) {
    state.projects.push(projectName);
    try {
      projectSync.setItem('ambient_light_projects_list', JSON.stringify(state.projects));
    } catch (e) {
      console.warn('Failed to save project list', e);
    }

    const enabledMap = JSON.parse(JSON.stringify(SCENE_ALL_CANDIDATE_EFFECTS));
    enabledMap.category = targetCategory;
    if (targetCategory === PROJECT_CATEGORY_NO_COLOR_GRADIENT) {
      enabledMap.music = enabledMap.music.filter(eff => eff !== 'color_rhythm');
      enabledMap.colorPresets = PROJECT_COLOR_PRESETS.map(([id]) => id).filter(id => id !== 'color_rhythm');
      enabledMap.colorPresetsVersion = 2;
    }
    saveProjectEnabledEffects(norm, enabledMap);

    // 为新项目初始化独立的模式灯效配置
    if (!state.projectScenes[projectName]) {
      const defScenes = DEFAULT_PROJECT_SCENES[norm] || DEFAULT_PROJECT_SCENES[projectName] || DEFAULT_PROJECT_SCENES['GQ5023'];
      const clonedScenes = JSON.parse(JSON.stringify(defScenes));
      if (targetCategory === PROJECT_CATEGORY_NO_COLOR_GRADIENT) {
        if (clonedScenes.home?.effect === 'color_rhythm') {
          clonedScenes.home.effect = clonedScenes.home.partyEnabled ? 'four_color' : 'breathing';
        }
        if (clonedScenes.music?.effect === 'color_rhythm') {
          clonedScenes.music.effect = 'breathing';
        }
      }
      state.projectScenes[projectName] = clonedScenes;
      try {
        projectSync.setItem('ambient_light_project_scenes', JSON.stringify(state.projectScenes));
      } catch (e) {}
    }
    renderProjectOptions();
  }
  switchProject(projectName);
  showUploadToast((state.lang === 'zh-CN' ? '已创建项目 ' : 'Project created: ') + projectName);
}

/**
 * 处理用户上传自定义示意图并自动识别发光灯位与尺寸
 */
const diagramUploads = new Map();

function encodeProjectDiagram(image) {
  const canvas = document.createElement('canvas');
  let scale = Math.min(1, 1920 / Math.max(image.width, image.height));
  for (let attempt = 0; attempt < 5; attempt++) {
    canvas.width = Math.max(1, Math.round(image.width * scale));
    canvas.height = Math.max(1, Math.round(image.height * scale));
    canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL('image/webp', 0.9);
    if (dataUrl.length <= 850_000 && dataUrl !== 'data:,') return dataUrl;
    scale *= 0.75;
  }
  throw new Error('示意图过大');
}

function decodeProjectDiagram(src) {
  const image = new Image();
  image.src = src;
  return image.decode().then(() => image);
}

async function handleProjectDiagramUpload(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  event.target.value = '';

  const project = normalizeProjectId(state.currentProject);
  const upload = Symbol();
  diagramUploads.set(project, upload);
  const src = URL.createObjectURL(file);
  try {
    const image = await decodeProjectDiagram(src);
    const detected = isCapsuleLightProject(project) ? null : autoDetectLightRingFromImage(image);
    const finalImage = detected?.cleanedDataUrl ? await decodeProjectDiagram(detected.cleanedDataUrl) : image;
    const dataUrl = encodeProjectDiagram(finalImage);
    if (diagramUploads.get(project) !== upload) return;

    for (const key of Object.keys(state.customDiagrams)) {
      if (key !== project && normalizeProjectId(key) === project) delete state.customDiagrams[key];
    }
    state.customDiagrams[project] = dataUrl;
    projectSync.setItem('ambient_light_custom_diagrams', JSON.stringify(state.customDiagrams));
    const config = { ...getProjectLightConfig(project), scale: 1.0 };
    if (detected) {
      config.left = detected.left;
      config.top = detected.top;
      config.width = detected.width;
    }
    saveProjectLightConfig(project, config);
    applyProjectLightConfig(state.currentProject);
    updateResetDiagramButtonVisibility();
    updateAllMockupImages();
    showUploadToast(state.lang === 'zh-CN' ? '示意图已更新，请点击左下角「确认保存」同步到线上' : 'Diagram updated. Click Confirm Save to sync online.');
  } catch (error) {
    if (diagramUploads.get(project) === upload) {
      showUploadToast(state.lang === 'zh-CN' ? '无法处理示意图，请选择有效图片' : 'Could not process this image.');
      console.warn('Could not process diagram', error);
    }
  } finally {
    URL.revokeObjectURL(src);
    if (diagramUploads.get(project) === upload) diagramUploads.delete(project);
  }
}

/**
 * 恢复当前项目的默认示意图及灯位
 */
function resetCurrentProjectDiagram() {
  const normId = normalizeProjectId(state.currentProject);
  let changed = false;
  if (state.customDiagrams[state.currentProject]) {
    delete state.customDiagrams[state.currentProject];
    changed = true;
  }
  if (state.customDiagrams[normId]) {
    delete state.customDiagrams[normId];
    changed = true;
  }
  if (changed) {
    try {
      projectSync.setItem('ambient_light_custom_diagrams', JSON.stringify(state.customDiagrams));
    } catch (e) {
      console.warn(e);
    }
  }

  resetCurrentProjectLightConfig();
  updateResetDiagramButtonVisibility();
  updateAllMockupImages();
  showUploadToast((state.lang === 'zh-CN' ? '已恢复 ' : 'Reset diagram for ') + state.currentProject + (state.lang === 'zh-CN' ? ' 默认示意图与灯位' : ' default diagram & light'));
}

/**
 * 根据是否包含自定义示意图决定是否显示恢复默认按钮
 */
function updateResetDiagramButtonVisibility() {
  const btn = document.getElementById('btnResetProjectDiagram');
  if (!btn) return;
  const normId = normalizeProjectId(state.currentProject);
  const hasCustom = !!(state.customDiagrams[state.currentProject] || state.customDiagrams[normId]);
  btn.style.display = hasCustom ? 'inline-flex' : 'none';
}

/**
 * 获取指定场景和通断状态下的示意图路径
 */
function getProjectMockupSrc(sceneId, isOff) {
  const p = state.currentProject;
  const norm = normalizeProjectId(p);
  const customImg = state.customDiagrams[p] || state.customDiagrams[norm];
  if (customImg) {
    return customImg;
  }
  if (norm === '3137' || p === '3137' || p === 'GQ3137') {
    return './assets/device_3137.png';
  }
  if (norm === 'GQ3135' || p === '3135' || p === 'GQ3135') {
    return './assets/device_GQ3135.png';
  }
  if (norm === 'GQ3136' || p === '3136' || p === 'GQ3136') {
    return './assets/device_GQ3136.png';
  }
  return isOff ? './assets/device_clean_off.png' : './assets/device_clean.png';
}

/**
 * 更新所有场景中的物理示意图
 */
function updateAllMockupImages() {
  const scenes = ['home', 'call', 'notification', 'charging', 'music', 'power'];
  scenes.forEach(sceneId => {
    const mockup = document.getElementById(`mockup_${sceneId}`);
    if (!mockup) return;
    const img = mockup.querySelector('.device-clean-img');
    if (!img) return;

    let isOff = false;
    if (sceneId === 'home') {
      isOff = !state.scenes.home.enabled || !isWithinActiveTime();
    } else {
      isOff = !state.scenes[sceneId]?.enabled;
    }
    img.src = getProjectMockupSrc(sceneId, isOff);
  });
}

/**
 * 浮动 Toast 提示
 */
function showUploadToast(message) {
  let toast = document.getElementById('floatingUploadToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'floatingUploadToast';
    toast.className = 'floating-toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 2400);
}
