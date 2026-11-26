// exportar.jsx - exporta o áudio da sequência ativa como WAV (preset do Premiere), sincronamente
var PRE = '/Applications/Adobe Premiere Pro 2026/Adobe Premiere Pro 2026.app/Contents/Settings/EncoderPresets/AudioForAudition.epr';
var OUT = (typeof SAIDA != 'undefined') ? SAIDA : '~/Desktop/export.wav';
var s = app.project.activeSequence; var r = s.exportAsMediaDirect(OUT, PRE, app.encoder.ENCODE_ENTIRE);
'export: ' + r + ' -> ' + OUT;
