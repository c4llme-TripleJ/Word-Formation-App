// Edit words, questions and topic packs here. After editing, upload again.
// Each word: [word, class, parts, note]. A part ending in "-" is a prefix, starting with "-" a suffix.
const F={
play:[
["playfully","adverb","play -ful -ly","In a playful way."],["play","verb","play","The base verb. After “to”, use this form."],
["player","noun","play -er","A person who plays."],
["playful","adjective","play -ful","Describes someone who likes to play."],
["playground","noun","play ground","A place to play. Two words joined, not a suffix."],
["replay","verb","re- play","To play again."],
["outplay","verb","out- play","To play better than someone."]],
act:[
["actively","adverb","act -ive -ly","In a busy or involved way."],
["inactive","adjective","in- act -ive","Not active."],["act","verb","act","To do something, or to perform."],
["actor","noun","act -or","A person who acts. Many people use it for everyone."],
["actress","noun","act -ress","A woman who acts. Sounds more traditional."],
["action","noun","act -ion","Something that is done."],
["active","adjective","act -ive","Busy doing things."],
["activity","noun","act -ive -ity","Something that people do."],
["react","verb","re- act","To act in response."],
["reactivate","verb","re- act -ive -ate","To make active again."]],
direct:[["direct","adjective","direct","Straight, without stopping or going through others."],
["directly","adverb","direct -ly","In a direct way."],["indirect","adjective","in- direct","Not direct."],
["indirectly","adverb","in- direct -ly","Not in a direct way."],["redirect","verb","re- direct","To send in a different direction."],["direct","verb","direct","To guide or lead."],["director","noun","direct -or","A person who directs."],["direction","noun","direct -ion","An action or thing connected with directing; also a way or course."]],
invent:[
["invention","noun","invent -ion","Something new that someone created, or the act of creating it."],
["inventive","adjective","invent -ive","Good at thinking of new ideas."],
["inventively","adverb","invent -ive -ly","In an inventive way."],
["reinvent","verb","re- invent","To change something so that it seems new."],["invent","verb","invent","To create something new."],["inventor","noun","invent -or","A person who invents."]],
economy:[
["economically","adverb","econom -ical -ly","In a way connected with the economy, or without waste."],
["uneconomical","adjective","un- econom -ical","Wasting money or resources."],
["economics","noun","econom -ics","The study of economies."],["economy","noun","economy","The system of money, trade and production."],
["economic","adjective","econom -ic","About the economy: “economic” is not the same as “economical”."],
["economical","adjective","econom -ical","Careful with money or resources."],
["economize","verb","econom -ize","To spend or use less."],
["economist","noun","econom -ist","A person who studies the economy."]]};
// Add your class’s own question to this list.
const Q=[
{s:"She decided to ___ in the school band.",fam:"play",o:[
["player",0,"After “to” we need the base form of a verb. “Player” is a noun for a person."],
["play",1,"After “to” we need the base form of a verb, and “play” is that form."],
["playful",0,"After “to” we need the base form of a verb. “Playful” is an adjective."]]},
{s:"She is a talented ___ (act).",fam:"act",o:[
["active",0,"After “a talented” we need a noun. “Active” is an adjective."],
["actor",1,"A noun for a person. Many people today say “actor” for everyone."],
["action",0,"We need a noun for a person. “Action” names something we do."],
["actress",1,"A noun for a person. It is correct, and sounds more traditional than “actor”."]]}];
const P=[["Play and Act",["play","act"]],["Who Does It?",["act","direct","invent"]],["Money Words",["economy"]]];

// Short drills: sentence, family, answer, wrong choices, rule.
[["The puppy is very ___ today.","play","playful",["play","player"],"After “very” here we need an adjective."],
["Can you ___ the video? I missed the ending.","play","replay",["player","playful"],"We need a verb meaning “play again”."],
["Firefighters must ___ quickly.","act","act",["action","active"],"After “must” we need a base verb."],
["Grandma is still very ___ at 80.","act","active",["action","act"],"After “very” here we need an adjective."],
["The film ___ won a prize.","direct","director",["direction","directly"],"We need a noun for a person."],
["This bus goes ___ to the airport.","direct","directly",["director","direction"],"We need an adverb to say how it goes."],
["In which ___ is the station?","direct","direction",["director","directly"],"We need a noun meaning a way."],
["The wheel was a very useful ___.","invent","invention",["inventor","invent"],"We need a noun for a thing."],
["She wants to ___ a robot that cleans.","invent","invent",["invention","inventive"],"After “to” here we need a base verb."],
["He is an ___ cook who creates new dishes.","invent","inventive",["invention","invent"],"We need an adjective to describe the cook."],
["Tourism is important to the local ___.","economy","economy",["economic","economize"],"After “the local” here we need a noun."],
["This small car is very ___ to run.","economy","economical",["economic","economy"],"We need an adjective meaning “not wasteful”."],
["We must ___ on water during the drought.","economy","economize",["economy","economical"],"After “must” we need a base verb."]
].forEach(([s,fam,a,wrong,rule])=>Q.push({s,fam,o:[[a,1,rule+` “${a}” fits.`],...wrong.map(w=>[w,0,rule+` “${w}” does not fit here.`])]}));
// Meanings of prefixes and suffixes.
const A={"re-":"again, or back","out-":"better or more than","in-":"not","un-":"not","-er":"a person or thing that does something","-or":"a person who does something","-ress":"a woman who does something","-ion":"makes a noun: an action or result","-ive":"makes an adjective: tending to do something","-ity":"makes a noun: a state or quality","-ate":"makes a verb","-ful":"makes an adjective: full of","-ly":"usually makes an adverb: in that way","-ic":"makes an adjective: connected with","-ical":"makes an adjective: connected with","-ics":"makes a noun: a subject of study","-ize":"makes a verb","-ist":"a person who studies or does something"};
