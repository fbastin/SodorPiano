<?php
// La capture d'écran du README, sous le bouton de lancement.
$page_meta = '<style>
.sp-capture { margin: 1.5rem 0 2rem; }
.sp-capture img { display: block; width: 100%; max-width: 1100px; height: auto;
    border-radius: 12px; box-shadow: 0 8px 24px rgba(15, 23, 42, 0.25); }
</style>';
// La description, pour les moteurs et les aperçus de lien (header.php la place dans <head>).
require_once __DIR__ . '/../includes/i18n.php';
$page_description = $lang === 'en'
    ? 'Sodor Piano Studio: a browser-based 88-key piano, with a sampled grand piano, six sound presets and playback of MusicXML and MuseScore scores.'
    : 'Sodor Piano Studio : un piano de 88 touches dans le navigateur, avec un piano à queue échantillonné, six sons et la lecture de partitions MusicXML et MuseScore.';
include '../header.php';

// Cette page travaille directement avec le clone du dépôt GitHub
// (https://github.com/fbastin/SodorPiano) présent dans ce répertoire.
// La présentation (résumé, fonctionnalités) est extraite du README du clone ;
// un « git pull » suffit pour la mettre à jour. L'application elle-même est
// servie en plein écran par index.html.

$repoDir = __DIR__;

// Lien vers le dépôt distant, déduit de la configuration du clone.
$repoUrl = 'https://github.com/fbastin/SodorPiano';
$gitConfig = $repoDir . '/.git/config';
if (is_readable($gitConfig)) {
    $cfg = file_get_contents($gitConfig);
    if (preg_match('#url\s*=\s*(\S+)#', $cfg, $m)) {
        $repoUrl = preg_replace('#\.git$#', '', trim($m[1]));
    }
}

// Extraction de contenu depuis le README du clone : README.fr.md pour la page
// en français, README.md sinon. Chaque langue a son README dans le dépôt, si
// bien qu'aucune traduction n'est à tenir à jour ici.
$en = $lang === 'en';
$intro = '';
$capture = null;
$features = array();
$readme = $repoDir . '/README.md';
if (!$en && is_readable($repoDir . '/README.fr.md')) {
    $readme = $repoDir . '/README.fr.md';
}
if (is_readable($readme)) {
    $lines = file($readme, FILE_IGNORE_NEW_LINES);
    $section = '';
    foreach ($lines as $line) {
        // Le titre principal (#) ouvre l'introduction ; les suivants, les sections.
        if (preg_match('/^(#{1,6})\s*(.+)$/', $line, $m)) {
            $section = strlen($m[1]) === 1 ? '' : mb_strtolower(trim($m[2]));
            continue;
        }
        $trim = trim($line);
        // La première image de l'introduction : ![texte](chemin du dépôt).
        if ($capture === null && $section === ''
            && preg_match('/^!\[([^\]]*)\]\(([^)\s]+)\)$/', $trim, $m)) {
            $capture = array('alt' => $m[1], 'src' => $m[2]);
            continue;
        }
        if ($intro === '' && $section === '' && $trim !== '') {
            $intro = $trim; // premier paragraphe sous le titre
        }
        if (in_array($section, array('features', 'fonctionnalités'), true)
            && preg_match('/^[-*]\s+(.+)$/', $trim, $m)) {
            $features[] = trim($m[1]);
        }
    }
}
if ($intro === '') {
    $intro = $en
        ? 'A browser-based 88-key piano, with a sampled grand piano and score playback.'
        : 'Un piano de 88 touches dans le navigateur, avec un piano à queue échantillonné et la lecture de partitions.';
}

// Le Markdown en ligne du README : code, gras et liens. Le texte est
// échappé d'abord ; les liens relatifs visent le dépôt sur GitHub.
function markdown_inline($text, $repoUrl) {
    $html = htmlspecialchars($text);
    $html = preg_replace('/`([^`]+)`/', '<code>$1</code>', $html);
    $html = preg_replace('/\*\*([^*]+)\*\*/', '<strong>$1</strong>', $html);
    return preg_replace_callback('/\[([^\]]+)\]\(([^)\s]+)\)/', function ($m) use ($repoUrl) {
        $url = preg_match('#^https?://#', $m[2]) ? $m[2] : $repoUrl . '/blob/main/' . $m[2];
        return '<a href="' . $url . '">' . $m[1] . '</a>';
    }, $html);
}
?>

<h1>Sodor Piano Studio</h1>

<p><?= markdown_inline($intro, $repoUrl) ?></p>

<p>
<a class="button" href="index.html"><?= $en ? 'Open the piano' : 'Lancer l\'application' ?> &rarr;</a>
</p>

<?php
// L'image est servie depuis le clone, comme le reste ; son adresse change
// avec elle, pour qu'un navigateur ne garde pas l'ancienne.
if ($capture !== null && !preg_match('#^(https?:)?//|\.\.#', $capture['src']) && is_file($repoDir . '/' . $capture['src'])):
    $src = $capture['src'] . '?v=' . filemtime($repoDir . '/' . $capture['src']); ?>
<figure class="sp-capture">
<a href="index.html"><img src="<?= htmlspecialchars($src) ?>" alt="<?= htmlspecialchars($capture['alt']) ?>" width="1600" height="1000" loading="lazy"></a>
</figure>
<?php endif; ?>

<?php if (!empty($features)): ?>
<h2><?= $en ? 'Features' : 'Fonctionnalités' ?></h2>
<ul>
<?php foreach ($features as $feature): ?>
    <li><?= markdown_inline($feature, $repoUrl) ?></li>
<?php endforeach; ?>
</ul>
<?php endif; ?>

<p>
<?php if ($en): ?>
The source code is kept in the repository
<a href="<?= htmlspecialchars($repoUrl) ?>"><?= htmlspecialchars($repoUrl) ?></a>,
which this page mirrors directly.
<?php else: ?>
Le code source est maintenu dans le dépôt
<a href="<?= htmlspecialchars($repoUrl) ?>"><?= htmlspecialchars($repoUrl) ?></a>,
dont cette page reflète directement le contenu.
<?php endif; ?>
</p>

<?php
include '../footer.php';
?>
