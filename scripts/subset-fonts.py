#!/usr/bin/env python3
"""
subset-fonts.py — verkleinert die drei Schriften auf das, was diese Website braucht.

Wird NICHT bei jedem Build ausgeführt. Die Ergebnisse liegen fertig in
assets/fonts/. Nur erneut laufen lassen, wenn eine Schrift ausgetauscht wird
oder Zeichen dazukommen, die hier nicht in ZEICHEN stehen.

    python3 -m pip install fonttools brotli
    python3 scripts/subset-fonts.py

Was passiert:
  1. Zeichensatz auf Deutsch begrenzen (statt des kompletten latin-Subsets von
     Google, das rund 340 Glyphen für ein Dutzend Sprachen mitbringt).
  2. Variable Achsen auf die tatsächlich genutzten Schnittbereiche einkochen.
"""
import os
import shutil
from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

SRC = 'assets/fonts'

# Deutsch plus die Typografie, die auf der Seite vorkommt.
ZEICHEN = (
    'abcdefghijklmnopqrstuvwxyz'
    'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    'äöüÄÖÜß'
    '0123456789'
    ' .,;:!?§&%/\\()[]{}@#*+-=<>|_'
    "'\"„“”‚‘’«»"
    '–—…·•→←↑↓×÷'
    '€$£¢°²³½¼¾'
    'áàâéèêíìîóòôúùûñçÁÀÂÉÈÊÍÌÎÓÒÔÚÙÛÑÇ'   # Namen und Fachbegriffe
    '©®™'
)

ACHSEN = {
    'bricolage-grotesque-latin.woff2': {'wght': (700, 800), 'opsz': 40},
    'inter-tight-latin.woff2':        {'wght': (400, 600)},
    'jetbrains-mono-latin.woff2':     {'wght': (400, 500)},
}

# JetBrains Mono bringt für die Pfeilglyphen keine Variationsdaten mit; der
# Subsetter bricht darüber ab. Pfeile stehen ohnehin nur in Fließtext (Inter Tight).
OHNE = {
    'jetbrains-mono-latin.woff2': '→←↑↓×÷«»½¼¾²³',
}

for datei, achsen in ACHSEN.items():
    pfad = os.path.join(SRC, datei)
    vorher = os.path.getsize(pfad)
    shutil.copy(pfad, pfad + '.orig')

    font = TTFont(pfad)
    if 'fvar' in font:
        font = instancer.instantiateVariableFont(font, achsen, inplace=False, updateFontNames=False)

    # fontTools lädt gvar lazy und legt für Glyphen ohne Variationsdaten
    # (space, Pfeile, …) keinen Eintrag an. Der Subsetter greift trotzdem darauf
    # zu und bricht mit KeyError ab. Fehlende Einträge vorab leer auffüllen.
    if 'gvar' in font:
        gvar = font['gvar']
        for glyphenname in font.getGlyphOrder():
            if glyphenname not in gvar.variations:
                gvar.variations[glyphenname] = []

    options = subset.Options()
    options.flavor = 'woff2'
    options.layout_features = ['kern', 'liga', 'clig', 'calt', 'tnum', 'ccmp', 'locl', 'mark', 'mkmk']
    options.desubroutinize = False
    options.hinting = True
    options.notdef_outline = False
    options.name_IDs = ['*']
    options.name_legacy = True
    options.recalc_bounds = True

    subsetter = subset.Subsetter(options=options)
    zeichen = ''.join(c for c in ZEICHEN if c not in OHNE.get(datei, ''))
    subsetter.populate(text=zeichen)
    subsetter.subset(font)
    font.flavor = 'woff2'
    font.save(pfad)

    nachher = os.path.getsize(pfad)
    print(f'{datei:38} {vorher/1024:6.1f} KB → {nachher/1024:6.1f} KB  '
          f'({100 - nachher/vorher*100:.0f} % kleiner)')
