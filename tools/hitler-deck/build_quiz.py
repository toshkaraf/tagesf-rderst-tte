import json
G=[
(3,[("Wie hieß Hitlers Vater zuerst?",["Schicklgruber","Hiedler","Braun","Hess"],2),
 ("Was steht auf dem Mahnstein in Braunau?",["„Nie wieder Faschismus“","„Ruhe in Frieden“","„Hier wohnte ein Künstler“","„Eintritt verboten“"],2),
 ("Wie verlief Hitlers Schulzeit in Linz?",["Er blieb sitzen und ging ohne Abschluss.","Er war der beste Schüler.","Er machte das Abitur.","Er wurde Klassensprecher."],3)]),
(6,[("Was passiert 1907 und 1908 an der Wiener Kunstakademie?",["Hitler wird abgelehnt.","Hitler wird Professor.","Hitler gewinnt einen Preis.","Hitler malt das Gebäude."],4),
 ("Wo wohnt Hitler von 1910 bis 1913 in Wien?",["In einem Männerheim","In einem Schloss","In einer Villa","In einem Zug"],5),
 ("In welcher Armee kämpft er 1914 freiwillig?",["Im bayerischen Heer","Im österreichischen Heer","Im französischen Heer","Im russischen Heer"],6)]),
(9,[("Welchen Rang erreicht Hitler im Ersten Weltkrieg?",["Gefreiter","General","Oberst","Leutnant"],7),
 ("Wer schlug ihn wohl für das Eiserne Kreuz vor?",["Der jüdische Offizier Hugo Gutmann","Kaiser Wilhelm II.","Paul von Hindenburg","Sein Vater"],8),
 ("Was passiert im Oktober 1918 in Pasewalk?",["Er liegt nach einem Gasangriff im Lazarett.","Er wird Kanzler.","Er heiratet.","Er flieht nach Wien."],9)]),
(12,[("Wie lautet Hitlers Mitgliedsnummer in der Deutschen Arbeiterpartei?",["555","7","1","1933"],10),
 ("Wie lange sitzt Hitler nach dem Putsch in Haft?",["Etwa neun Monate","Etwa sechs Jahre","Etwa zwei Wochen","Etwa zwanzig Jahre"],12),
 ("Was diktiert er in Landsberg?",["„Mein Kampf“","Das Grundgesetz","Ein Kochbuch","Eine Verfassung"],12)]),
(15,[("Wer gewinnt 1932 die Wahl zum Reichspräsidenten?",["Hindenburg","Hitler","Thälmann","Brüning"],13),
 ("Was ist das beste freie Wahlergebnis der NSDAP?",["37,3 Prozent","51 Prozent","62 Prozent","90 Prozent"],14),
 ("Wie lange ist Hitler staatenlos?",["Von 1925 bis 1932","Von 1900 bis 1905","Von 1933 bis 1945","Sein ganzes Leben"],15)]),
(18,[("Wie wird Hitler 1933 Reichskanzler?",["Er wird ernannt.","Er gewinnt eine Wahl.","Er erobert Berlin.","Er kauft das Amt."],16),
 ("Was passiert nach 1933 mit seinen Steuerschulden?",["Sie werden erlassen.","Er zahlt alles sofort.","Sie werden verdoppelt.","Er verkauft sein Haus."],17),
 ("Was bedeutet „Mann des Jahres“ bei TIME?",["Die Person, die die Welt am meisten bewegt","Der beste Mensch des Jahres","Der Sieger einer Wahl","Der größte Friedensstifter"],18)]),
(22,[("Wie isst Hitler später meistens?",["Vor allem vegetarisch","Nur Fleisch","Nur Fisch","Nur Süßigkeiten"],19),
 ("Wer gibt ihm viele Medikamente und Spritzen?",["Sein Arzt Theodor Morell","Seine Köchin","Sein Fahrer","Hermann Göring"],21),
 ("Wie heißt Hitlers Schäferhündin?",["Blondi","Bella","Lilli","Rex"],22)]),
(26,[("Wie heißt die von Hitler geplante Hauptstadt?",["Germania","Hitlerstadt","Berlinia","Neu-Wien"],23),
 ("Welche Filme schenkt Goebbels Hitler 1937?",["Micky-Maus-Filme","Westernfilme","Stummfilme von Chaplin","Dokumentarfilme"],24),
 ("Warum nennt ein Abgeordneter Hitler 1939 für den Friedensnobelpreis?",["Als Spott auf die Politik des Nachgebens","Weil Hitler Frieden wollte","Weil er gewonnen hatte","Weil er Schweden besuchte"],25)]),
(30,[("Was erscheint 2016 von „Mein Kampf“?",["Eine kritische, kommentierte Ausgabe","Ein Film","Ein Comic","Ein Hörspiel"],28),
 ("Wie viele Juden ermorden die Nazis?",["Etwa sechs Millionen","Etwa sechstausend","Etwa sechzigtausend","Etwa sechshunderttausend"],29),
 ("Wie beginnt das Grundgesetz von 1949?",["„Die Würde des Menschen ist unantastbar.“","„Der Staat ist alles.“","„Alle Macht dem Führer.“","„Jeder für sich.“"],30)]),
]
out={"title":"Hitler: Fakten, die man selten hört","groups":[{"after":a,"q":[{"q":q,"a":ans,"s":s} for q,ans,s in qs]} for a,qs in G]}
print(len(out['groups']),sum(len(g['q']) for g in out['groups']))
json.dump(out,open('quiz.json','w'),ensure_ascii=False,indent=1)
