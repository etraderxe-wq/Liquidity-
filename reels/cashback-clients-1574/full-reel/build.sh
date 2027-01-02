#!/usr/bin/env bash
# build.jsx → project.ecproj
set -e; cd "$(dirname "$0")"; sed "s#__DIR__#$PWD#" build.jsx > renders/_build.jsx
effectcraft-cli script renders/_build.jsx --empty --save-as "$PWD/renders/project.ecproj"
