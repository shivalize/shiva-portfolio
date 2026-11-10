import subprocess
import os

FONTS = {
    "serif_bold": "/usr/share/fonts/truetype/noto/NotoSerif-Bold.ttf",
    "serif_regular": "/usr/share/fonts/truetype/noto/NotoSerif-Regular.ttf",
    "serif_italic": "/usr/share/fonts/truetype/noto/NotoSerif-Italic.ttf",
    "sans_bold": "/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf",
    "sans_regular": "/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf",
}

OUT_DIR = "/app/applet/public/assets/magazine"
os.makedirs(OUT_DIR, exist_ok=True)

# Helper function to run convert commands
def run_cmd(cmd):
    res = subprocess.run(cmd, shell=True, capture_output=True, text=True)
    if res.returncode != 0:
        print(f"Error executing: {cmd}\n{res.stderr}")
    else:
        print(f"Success: {cmd[:60]}...")

print("Generating high-resolution A4 magazine page designs (595x842 pt)...")

# --- PAGE 02: 01 / THE MAN & WHO WAS JOHN? ---
cmd_p2 = f"""
convert -size 595x842 xc:white \\
  -font {FONTS['sans_bold']} -pointsize 13 -fill "#555555" -annotate +40+55 "02/ THE MAN" \\
  -font {FONTS['sans_regular']} -pointsize 11 -fill "#888888" -annotate +510+55 "P. 02" \\
  -stroke "#e0e0e0" -strokewidth 1 -draw "line 40,68 555,68" -stroke none \\
  -font {FONTS['serif_italic']} -pointsize 19 -fill "#333333" -annotate +40+110 "Beyond the music," \\
  -font {FONTS['serif_italic']} -pointsize 19 -fill "#333333" -annotate +40+135 "beyond the myth." \\
  -font {FONTS['serif_regular']} -pointsize 10.5 -fill "#333333" \\
  -annotate +40+180 "John Lennon was never easy to define. To millions, he" \\
  -annotate +40+198 "was the sharp-witted Beatle with round glasses," \\
  -annotate +40+216 "a guitar, and a voice that helped define a generation." \\
  -annotate +40+234 "Born in Liverpool in 1940, Lennon grew up" \\
  -annotate +40+252 "surrounded by music and developed an early" \\
  -annotate +40+270 "fascination with songwriting." \\
  -annotate +40+305 "Behind the famous Beatle was a man shaped by" \\
  -annotate +40+323 "complicated relationships, personal loss, changing" \\
  -annotate +40+341 "beliefs, and an increasing desire for privacy. His" \\
  -annotate +40+359 "relationship with Yoko Ono became an important part" \\
  -annotate +40+377 "of both his personal and creative life, taking him" \\
  -annotate +40+395 "beyond the identity he had built with The Beatles." \\
  -annotate +40+430 "As his career changed, Lennon became less" \\
  -annotate +40+448 "interested in maintaining the image the world" \\
  -annotate +40+466 "expected of him and more interested in exploring" \\
  -annotate +40+484 "his own ideas, relationships, and sense of self." \\
  -annotate +40+519 "In the later years of his life, family became" \\
  -annotate +40+537 "increasingly important to Lennon. Following the" \\
  -annotate +40+555 "birth of his son Sean in 1975, he stepped away" \\
  -annotate +40+573 "from the spotlight and spent several years" \\
  -annotate +40+591 "focusing on fatherhood and life at home." \\
  -stroke "#cccccc" -strokewidth 1 -fill "#1a1a1a" -draw "roundrectangle 340,120 555,750 12,12" -stroke none \\
  -fill "#222222" -draw "circle 447,380 447,480" \\
  -font {FONTS['serif_bold']} -pointsize 95 -fill "#333333" -annotate +375+420 "JL" \\
  -font {FONTS['sans_bold']} -pointsize 11 -fill "#ffffff" -annotate +365+710 "JOHN LENNON · PORTRAIT" \\
  -stroke "#e0e0e0" -strokewidth 1 -draw "line 40,795 555,795" -stroke none \\
  -font {FONTS['sans_regular']} -pointsize 9 -fill "#999999" -annotate +40+815 "JOHN LENNON EDITORIAL ARCHIVE · A4 PORTRAIT" \\
  {OUT_DIR}/page_02.jpg
"""
run_cmd(cmd_p2)

# --- PAGE 03: WHO WAS JOHN? ---
cmd_p3 = f"""
convert -size 595x842 xc:white \\
  -font {FONTS['sans_bold']} -pointsize 13 -fill "#555555" -annotate +40+55 "PORTRAIT / OVERVIEW" \\
  -font {FONTS['sans_regular']} -pointsize 11 -fill "#888888" -annotate +510+55 "P. 03" \\
  -stroke "#e0e0e0" -strokewidth 1 -draw "line 40,68 555,68" -stroke none \\
  -font {FONTS['serif_bold']} -pointsize 38 -fill "#111111" -annotate +40+125 "WHO" \\
  -font {FONTS['serif_bold']} -pointsize 38 -fill "#111111" -annotate +40+165 "WAS" \\
  -font {FONTS['serif_bold']} -pointsize 38 -fill "#111111" -annotate +40+205 "JOHN?" \\
  -font {FONTS['serif_regular']} -pointsize 10 -fill "#333333" \\
  -annotate +40+250 "Fame transformed Lennon almost as quickly" \\
  -annotate +40+268 "as it transformed the world around him." \\
  -annotate +40+286 "The Beatles became symbols of youth, change," \\
  -annotate +40+304 "and cultural freedom. As The Beatles evolved," \\
  -annotate +40+322 "so did Lennon." \\
  -annotate +40+357 "As the band's popularity grew, so did its" \\
  -annotate +40+375 "creative ambition. The Beatles moved from" \\
  -annotate +40+393 "straightforward rock and roll toward experimentation" \\
  -annotate +40+411 "with sound, studio techniques, unconventional" \\
  -annotate +40+429 "structures, and new forms of expression." \\
  -annotate +40+464 "Their records became more than collections" \\
  -annotate +40+482 "of songs — they became cultural objects that" \\
  -annotate +40+500 "reflected the rapidly changing world around" \\
  -annotate +40+518 "them. Lennon stood at the centre of that" \\
  -annotate +40+536 "transformation — sharp, restless, and" \\
  -annotate +40+554 "increasingly experimental." \\
  -stroke "#cccccc" -strokewidth 1 -fill "#111111" -draw "roundrectangle 290,100 555,750 12,12" -stroke none \\
  -fill "#222222" -draw "circle 422,350 422,460" \\
  -font {FONTS['serif_bold']} -pointsize 80 -fill "#ffffff" -annotate +335+400 "IMAGINE" \\
  -font {FONTS['sans_bold']} -pointsize 11 -fill "#ffffff" -annotate +330+710 "B&W PROFILE PHOTOGRAPH" \\
  -stroke "#e0e0e0" -strokewidth 1 -draw "line 40,795 555,795" -stroke none \\
  -font {FONTS['sans_regular']} -pointsize 9 -fill "#999999" -annotate +450+815 "SPREAD 01" \\
  {OUT_DIR}/page_03.jpg
"""
run_cmd(cmd_p3)

# --- PAGE 04: 02 / PRIVATE LIFE — BEYOND THE ICON ---
cmd_p4 = f"""
convert -size 595x842 xc:white \\
  -font {FONTS['sans_bold']} -pointsize 13 -fill "#555555" -annotate +40+55 "02/ PRIVATE LIFE" \\
  -font {FONTS['sans_regular']} -pointsize 11 -fill "#888888" -annotate +510+55 "P. 04" \\
  -stroke "#e0e0e0" -strokewidth 1 -draw "line 40,68 555,68" -stroke none \\
  -font {FONTS['serif_bold']} -pointsize 36 -fill "#111111" -annotate +210+120 "BEYOND" \\
  -font {FONTS['serif_bold']} -pointsize 36 -fill "#111111" -annotate +230+160 "THE" \\
  -font {FONTS['serif_bold']} -pointsize 36 -fill "#111111" -annotate +210+200 "ICON" \\
  -stroke "#aaaaaa" -strokewidth 1 -fill "#1a1a1a" -draw "roundrectangle 40,100 190,320 8,8" -stroke none \\
  -stroke "#aaaaaa" -strokewidth 1 -fill "#1a1a1a" -draw "roundrectangle 405,100 555,320 8,8" -stroke none \\
  -font {FONTS['sans_bold']} -pointsize 10 -fill "#ffffff" -annotate +55+300 "PRIVATE MOMENTS" \\
  -font {FONTS['sans_bold']} -pointsize 10 -fill "#ffffff" -annotate +420+300 "REFLECTION" \\
  -font {FONTS['serif_regular']} -pointsize 10 -fill "#333333" \\
  -annotate +40+355 "For years, the world knew John Lennon" \\
  -annotate +40+373 "through photographs, records, interviews," \\
  -annotate +40+391 "and performances, but the public image" \\
  -annotate +40+409 "was only one part of who he was. Behind" \\
  -annotate +40+427 "the famous Beatle was a man shaped by" \\
  -annotate +40+445 "complicated relationships, personal loss," \\
  -annotate +40+463 "changing beliefs, and an increasing desire" \\
  -annotate +40+481 "for privacy. His relationship with Yoko Ono" \\
  -annotate +40+499 "became an important part of both his" \\
  -annotate +40+517 "personal and creative life." \\
  -annotate +295+355 "Away from the stage and the constant" \\
  -annotate +295+373 "attention of the press, Lennon found value" \\
  -annotate +295+391 "in ordinary moments that fame had made" \\
  -annotate +295+409 "difficult to experience. Home, family, and" \\
  -annotate +295+427 "time away from the public eye gave him a" \\
  -annotate +295+445 "different kind of freedom. His quieter years" \\
  -annotate +295+463 "did not erase the rebellious musician or" \\
  -annotate +295+481 "cultural icon; instead, they revealed a more" \\
  -annotate +295+499 "vulnerable and reflective side of him." \\
  -stroke "#aaaaaa" -strokewidth 1 -fill "#1a1a1a" -draw "roundrectangle 295,540 555,750 8,8" -stroke none \\
  -font {FONTS['sans_bold']} -pointsize 10 -fill "#ffffff" -annotate +330+730 "WITH SEAN LENNON" \\
  -stroke "#e0e0e0" -strokewidth 1 -draw "line 40,795 555,795" -stroke none \\
  -font {FONTS['sans_regular']} -pointsize 9 -fill "#999999" -annotate +40+815 "JOHN LENNON EDITORIAL ARCHIVE" \\
  {OUT_DIR}/page_04.jpg
"""
run_cmd(cmd_p4)

# --- PAGE 05: 02 / LEGACY — IMAGINE STILL ---
cmd_p5 = f"""
convert -size 595x842 xc:white \\
  -font {FONTS['sans_bold']} -pointsize 13 -fill "#555555" -annotate +40+55 "02/ LEGACY" \\
  -font {FONTS['sans_regular']} -pointsize 11 -fill "#888888" -annotate +510+55 "P. 05" \\
  -stroke "#e0e0e0" -strokewidth 1 -draw "line 40,68 555,68" -stroke none \\
  -font {FONTS['serif_italic']} -pointsize 14 -fill "#666666" -annotate +40+105 "why does the" \\
  -font {FONTS['serif_italic']} -pointsize 14 -fill "#666666" -annotate +40+125 "image remain?" \\
  -font {FONTS['serif_regular']} -pointsize 9.5 -fill "#333333" \\
  -annotate +40+165 "More than four decades after his" \\
  -annotate +40+183 "death, John Lennon remains one" \\
  -annotate +40+201 "of the most recognizable figures" \\
  -annotate +40+219 "in modern music and culture." \\
  -annotate +40+237 "His influence extends far beyond" \\
  -annotate +40+255 "The Beatles and his solo recordings," \\
  -annotate +40+273 "reaching into art, fashion, activism," \\
  -annotate +40+291 "film, and popular culture." \\
  -annotate +40+326 "His life was filled with contradictions —" \\
  -annotate +40+344 "idealism and anger, rebellion and" \\
  -annotate +40+362 "vulnerability, enormous fame and" \\
  -annotate +40+380 "a constant desire for privacy —" \\
  -annotate +40+398 "but these contradictions are part of" \\
  -annotate +40+416 "what continue to make him compelling." \\
  -annotate +40+451 "Rather than leaving behind a single" \\
  -annotate +40+469 "message, Lennon left behind questions" \\
  -annotate +40+487 "about peace, identity, creativity," \\
  -annotate +40+505 "love, and the world we choose to create." \\
  -annotate +40+540 "His photographs remain instantly" \\
  -annotate +40+558 "recognizable, his music continues to" \\
  -annotate +40+576 "reach new generations, and his ideas" \\
  -annotate +40+594 "are still debated and reinterpreted." \\
  -annotate +40+629 "The music continues, the image" \\
  -annotate +40+647 "remains, and the conversation" \\
  -annotate +40+665 "is still not over." \\
  -fill "#3C4E9C" -stroke "#2A3978" -strokewidth 2 -draw "roundrectangle 240,90 560,750 8,8" -stroke none \\
  -font {FONTS['serif_bold']} -pointsize 32 -fill "#ffffff" -annotate +275+150 "IMAGINE" \\
  -font {FONTS['serif_bold']} -pointsize 32 -fill "#ffffff" -annotate +290+190 "STILL" \\
  -stroke "#ffffff" -strokewidth 3 -fill "#111111" -draw "roundrectangle 260,220 540,580 4,4" -stroke none \\
  -font {FONTS['serif_bold']} -pointsize 60 -fill "#ffffff" -annotate +350+430 "JL" \\
  -font {FONTS['serif_regular']} -pointsize 13 -fill "#ffffff" -annotate +275+630 "THE MUSIC CONTINUES" \\
  -font {FONTS['sans_bold']} -pointsize 14 -fill "#ffffff" -annotate +330+670 "1940 - 1980" \\
  -font {FONTS['sans_regular']} -pointsize 9 -fill "#bbccff" -annotate +265+715 "MUSIC / PEACE / CULTURE / MEMORY" \\
  -stroke "#e0e0e0" -strokewidth 1 -draw "line 40,795 555,795" -stroke none \\
  -font {FONTS['sans_regular']} -pointsize 9 -fill "#999999" -annotate +450+815 "SPREAD 02" \\
  {OUT_DIR}/page_05.jpg
"""
run_cmd(cmd_p5)

# --- PAGE 06: 02 / THE PHENOMENON — FOUR BECAME ONE ---
cmd_p6 = f"""
convert -size 595x842 xc:white \\
  -font {FONTS['sans_bold']} -pointsize 13 -fill "#555555" -annotate +40+55 "02/ THE PHENOMENON" \\
  -font {FONTS['sans_regular']} -pointsize 11 -fill "#888888" -annotate +510+55 "P. 06" \\
  -stroke "#e0e0e0" -strokewidth 1 -draw "line 40,68 555,68" -stroke none \\
  -font {FONTS['serif_bold']} -pointsize 34 -fill "#111111" -annotate +40+115 "FOUR" \\
  -font {FONTS['serif_bold']} -pointsize 34 -fill "#111111" -annotate +40+152 "BECAME" \\
  -font {FONTS['serif_bold']} -pointsize 34 -fill "#111111" -annotate +40+189 "ONE" \\
  -stroke "#bbbbbb" -strokewidth 1 -fill "#1a1a1a" -draw "roundrectangle 50,210 545,550 16,16" -stroke none \\
  -font {FONTS['serif_bold']} -pointsize 48 -fill "#ffffff" -annotate +130+390 "THE BEATLES" \\
  -font {FONTS['sans_bold']} -pointsize 13 -fill "#ffffff" -annotate +150+520 "PAUL  ·  GEORGE  ·  JOHN  ·  RINGO" \\
  -font {FONTS['serif_bold']} -pointsize 14 -fill "#111111" -annotate +40+585 "PAUL GEORGE JOHN RINGO" \\
  -font {FONTS['serif_regular']} -pointsize 9.5 -fill "#333333" \\
  -annotate +40+620 "Four musicians from Liverpool became one" \\
  -annotate +40+638 "of the most influential creative forces of" \\
  -annotate +40+656 "the twentieth century. The Beatles transformed" \\
  -annotate +40+674 "popular music into a cultural language," \\
  -annotate +40+692 "changing the way young people dressed," \\
  -annotate +40+710 "thought, listened and imagined themselves." \\
  -annotate +305+620 "As the band's popularity grew, so did its" \\
  -annotate +305+638 "creative ambition. The Beatles moved from" \\
  -annotate +305+656 "straightforward rock and roll toward" \\
  -annotate +305+674 "experimentation with sound, studio" \\
  -annotate +305+692 "techniques, unconventional structures, and" \\
  -annotate +305+710 "new forms of expression." \\
  -stroke "#e0e0e0" -strokewidth 1 -draw "line 40,795 555,795" -stroke none \\
  -font {FONTS['sans_regular']} -pointsize 9 -fill "#999999" -annotate +40+815 "JOHN LENNON EDITORIAL ARCHIVE" \\
  {OUT_DIR}/page_06.jpg
"""
run_cmd(cmd_p6)

# --- PAGE 07: 03 / BREAKING AWAY — FROM BEATLES TO ARTIST ---
cmd_p7 = f"""
convert -size 595x842 xc:white \\
  -font {FONTS['sans_bold']} -pointsize 13 -fill "#555555" -annotate +40+55 "03/ BREAKING AWAY" \\
  -font {FONTS['sans_regular']} -pointsize 11 -fill "#888888" -annotate +510+55 "P. 07" \\
  -stroke "#e0e0e0" -strokewidth 1 -draw "line 40,68 555,68" -stroke none \\
  -font {FONTS['serif_italic']} -pointsize 18 -fill "#444444" -annotate +40+110 "From BEATLES To ARTIST" \\
  -font {FONTS['serif_regular']} -pointsize 10 -fill "#333333" \\
  -annotate +40+160 "Leaving The Beatles did not mean leaving" \\
  -annotate +40+178 "music behind. It meant leaving behind an" \\
  -annotate +40+196 "identity that had become larger than the" \\
  -annotate +40+214 "people who created it. The decision to step" \\
  -annotate +40+232 "away from the most famous band in the world" \\
  -annotate +40+250 "was both terrifying and liberating." \\
  -annotate +40+285 "In the years that followed, Lennon released" \\
  -annotate +40+303 "some of his most personal and enduring work," \\
  -annotate +40+321 "including 'Plastic Ono Band' and 'Imagine'." \\
  -annotate +40+339 "Free from the expectations of being a Beatle," \\
  -annotate +40+357 "he explored raw emotion, social commentary," \\
  -annotate +40+375 "and unvarnished honesty." \\
  -annotate +40+410 "His solo recordings revealed a songwriter" \\
  -annotate +40+428 "unafraid of vulnerability, addressing his" \\
  -annotate +40+446 "own fears, beliefs, and hopes for peace." \\
  -stroke "#bbbbbb" -strokewidth 1 -fill "#1a1a1a" -draw "roundrectangle 280,100 555,750 12,12" -stroke none \\
  -fill "#222222" -draw "circle 417,380 417,490" \\
  -font {FONTS['serif_bold']} -pointsize 52 -fill "#ffffff" -annotate +330+430 "SOLO" \\
  -font {FONTS['sans_bold']} -pointsize 11 -fill "#ffffff" -annotate +335+710 "PORTRAIT IN DARK COAT" \\
  -stroke "#e0e0e0" -strokewidth 1 -draw "line 40,795 555,795" -stroke none \\
  -font {FONTS['sans_regular']} -pointsize 9 -fill "#999999" -annotate +450+815 "SPREAD 03" \\
  {OUT_DIR}/page_07.jpg
"""
run_cmd(cmd_p7)

# --- PAGE 08: 02 / ACTIVISM — WAR IS OVER! ---
cmd_p8 = f"""
convert -size 595x842 xc:white \\
  -font {FONTS['sans_bold']} -pointsize 13 -fill "#555555" -annotate +40+55 "02/ ACTIVISM" \\
  -font {FONTS['sans_regular']} -pointsize 11 -fill "#888888" -annotate +510+55 "P. 08" \\
  -stroke "#e0e0e0" -strokewidth 1 -draw "line 40,68 555,68" -stroke none \\
  -stroke "#aaaaaa" -strokewidth 1 -fill "#1a1a1a" -draw "roundrectangle 40,95 350,560 14,14" -stroke none \\
  -fill "#ffffff" -draw "rectangle 65,135 325,520" \\
  -font {FONTS['sans_bold']} -pointsize 32 -fill "#111111" -annotate +95+230 "WAR" \\
  -font {FONTS['sans_bold']} -pointsize 32 -fill "#111111" -annotate +100+275 "IS" \\
  -font {FONTS['sans_bold']} -pointsize 32 -fill "#111111" -annotate +80+320 "OVER!" \\
  -font {FONTS['sans_regular']} -pointsize 10 -fill "#444444" -annotate +115+355 "IF YOU WANT IT" \\
  -font {FONTS['serif_bold']} -pointsize 30 -fill "#111111" -annotate +40+615 "WAR IS" \\
  -font {FONTS['sans_bold']} -pointsize 30 -fill "#EAB308" -annotate +40+655 "OVER!" \\
  -font {FONTS['sans_bold']} -pointsize 10 -fill "#444444" -annotate +40+680 "IF YOU WANT IT" \\
  -font {FONTS['sans_bold']} -pointsize 10 -fill "#666666" -annotate +370+110 "A CAMPAIGN WITHOUT A" \\
  -font {FONTS['sans_bold']} -pointsize 10 -fill "#666666" -annotate +370+124 "COMMERCIAL" \\
  -font {FONTS['serif_regular']} -pointsize 9.5 -fill "#333333" \\
  -annotate +370+155 "Instead of presenting peace as an" \\
  -annotate +370+173 "abstract political idea, Lennon and" \\
  -annotate +370+191 "Ono turned it into an image. The words" \\
  -annotate +370+209 "'WAR IS OVER!' appeared on posters," \\
  -annotate +370+227 "billboards, newspapers, and other public" \\
  -annotate +370+245 "spaces, transforming a short sentence" \\
  -annotate +370+263 "into a campaign that could travel far" \\
  -annotate +370+281 "beyond a concert hall." \\
  -font {FONTS['sans_bold']} -pointsize 10 -fill "#666666" -annotate +370+330 "WHY IT WORKED" \\
  -font {FONTS['serif_regular']} -pointsize 9.5 -fill "#333333" \\
  -annotate +370+358 "The power of the campaign came from" \\
  -annotate +370+376 "its simplicity. There was no complicated" \\
  -annotate +370+394 "argument to decode and no elaborate" \\
  -annotate +370+412 "visual language to understand. The statement" \\
  -annotate +370+430 "could be read in seconds." \\
  -font {FONTS['sans_bold']} -pointsize 10 -fill "#666666" -annotate +370+480 "THE MESSAGE" \\
  -font {FONTS['serif_regular']} -pointsize 9.5 -fill "#333333" \\
  -annotate +370+508 "Lennon and Yoko Ono believed that" \\
  -annotate +370+526 "music and art could exist beyond" \\
  -annotate +370+544 "entertainment. During a period dominated" \\
  -annotate +370+562 "by political conflict, they drew attention" \\
  -annotate +370+580 "to the possibility of peace." \\
  -stroke "#e0e0e0" -strokewidth 1 -draw "line 40,795 555,795" -stroke none \\
  -font {FONTS['sans_regular']} -pointsize 9 -fill "#999999" -annotate +40+815 "JOHN LENNON EDITORIAL ARCHIVE" \\
  {OUT_DIR}/page_08.jpg
"""
run_cmd(cmd_p8)

# --- PAGE 09: 1969 BED-IN FOR PEACE ---
cmd_p9 = f"""
convert -size 595x842 xc:white \\
  -font {FONTS['sans_bold']} -pointsize 13 -fill "#555555" -annotate +40+55 "02/ ACTIVISM" \\
  -font {FONTS['sans_regular']} -pointsize 11 -fill "#888888" -annotate +510+55 "P. 09" \\
  -stroke "#e0e0e0" -strokewidth 1 -draw "line 40,68 555,68" -stroke none \\
  -stroke "#aaaaaa" -strokewidth 1 -fill "#1a1a1a" -draw "roundrectangle 40,95 555,500 14,14" -stroke none \\
  -fill "#ffffff" -draw "rectangle 70,125 180,185" \\
  -font {FONTS['sans_bold']} -pointsize 14 -fill "#111111" -annotate +80+160 "BED PEACE" \\
  -font {FONTS['serif_bold']} -pointsize 42 -fill "#ffffff" -annotate +170+330 "BED-IN FOR PEACE" \\
  -fill "#E52222" -draw "roundrectangle 245,525 350,565 18,18" \\
  -font {FONTS['sans_bold']} -pointsize 18 -fill "#ffffff" -annotate +272+553 "1969" \\
  -font {FONTS['serif_bold']} -pointsize 16 -fill "#111111" -annotate +215+600 "BED-IN FOR PEACE" \\
  -font {FONTS['serif_regular']} -pointsize 9.5 -fill "#333333" \\
  -annotate +40+635 "In March 1969, John Lennon and Yoko" \\
  -annotate +40+653 "Ono turned their honeymoon into an" \\
  -annotate +40+671 "unusual public protest for peace. Instead" \\
  -annotate +40+689 "of taking their message to the streets, they" \\
  -annotate +40+707 "invited journalists and photographers into" \\
  -annotate +40+725 "their hotel room, where they spent several" \\
  -annotate +40+743 "days speaking openly about war and peace." \\
  -annotate +305+635 "Their bedroom became a temporary press" \\
  -annotate +305+653 "room and a stage for their ideas, challenging" \\
  -annotate +305+671 "the traditional image of what a political" \\
  -annotate +305+689 "protest could look like. What appeared quiet" \\
  -annotate +305+707 "and almost ordinary became a carefully" \\
  -annotate +305+725 "observed act of public resistance." \\
  -stroke "#e0e0e0" -strokewidth 1 -draw "line 40,795 555,795" -stroke none \\
  -font {FONTS['sans_regular']} -pointsize 9 -fill "#999999" -annotate +450+815 "SPREAD 04" \\
  {OUT_DIR}/page_09.jpg
"""
run_cmd(cmd_p9)

print("All 8 magazine pages successfully generated in /app/applet/public/assets/magazine!")
