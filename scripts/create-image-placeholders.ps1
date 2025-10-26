# Create base directories
$baseDir = "c:/Users/artec/Downloads/mysite-v6 (1)/public/images"
New-Item -ItemType Directory -Force -Path "$baseDir/insights"
New-Item -ItemType Directory -Force -Path "$baseDir/projects"

# Insights image placeholders
$insights = @(
    "tech-stack",
    "dynamic-arch"
)

foreach ($insight in $insights) {
    $files = @(
        "$baseDir/insights/$insight-hero.jpg",
        "$baseDir/insights/$insight-thumb.jpg",
        "$baseDir/insights/$insight-diagram.jpg"
    )
    foreach ($file in $files) {
        if (-not (Test-Path $file)) {
            New-Item -ItemType File -Force -Path $file
        }
    }
}

# Projects image placeholders
$projects = @(
    "strategy-transform",
    "design-system",
    "dev-platform",
    "ai-chatbot",
    "ai-product-strategy",
    "ai-transformation-strategy",
    "business-strategy",
    "personal-portfolio",
    "smart-home"
)

foreach ($project in $projects) {
    $files = @(
        "$baseDir/projects/$project-hero.jpg",
        "$baseDir/projects/$project-thumb.jpg",
        "$baseDir/projects/$project-arch.jpg",
        "$baseDir/projects/$project-flow-1.jpg",
        "$baseDir/projects/$project-flow-2.jpg",
        "$baseDir/projects/$project-impact.jpg"
    )
    foreach ($file in $files) {
        if (-not (Test-Path $file)) {
            New-Item -ItemType File -Force -Path $file
        }
    }
}
