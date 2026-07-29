const verses = [

{
verse:"If God is for us who can be against us?",
ref:"Roman 8:31"
},

{
verse:"When I am afraid I put my trust in you.",
ref:"Psalms 56:3"
},

{
verse:"God will always love you.",
ref:"John 4:16"
},

{
verse:"Walk by faith not by sight.",
ref:"Corinthians 5:7"
},

{
verse:"God  didn't bring you these far to leave you.",
ref:"Philippians 1:6"
},

{
verse:"Commit your plan to the Lord and your plans will stablished.",
ref:"Proverbs 16:3"
},
{
verse:"Your time is limited, so don't waste it living someone else's life.",
ref:"Steve Jobs"
},

{
verse:"Absorb what is useful, discard what is useless, and add what is specifically your own.",
ref:"Bruce Lee"
},
{
verse:"Success is not final, failure is not fatal: It is the courrage to continue that counts.",
ref:"Winston Churchill"
},
{
verse:"The unexamined life is not worth living.",
ref:"Socrates"
},
{
    verse:"The best way to predict your future is to create it.",
    ref:"Abraham Lincoln"
},
{
    verse:"The man who moves a mountain begins by carrying away small stones.",
    ref:"Confucius"
},
{
    verse:"Dreams without goals are just dreams.",
    ref:"Denzel Washington"
},
{
    verse:"The only true wisdom is in knowing you know nothing",
    ref:"Socrates"
},
{
    verse:"Beware the barrenness of a busy life..",
    ref:"Socrates"
},
{
    verse:"Contentment is natural wealth; luxury is artificial poverty.",
    ref:"Socrates"
},
{
    verse:"At the end of the day, if you're tired, it means you're were brave enough to try. Rest, but don't you dare quit."
},
{
verse:"And if things don't go as planned, let it be. There wil always be great things out there waiting for you."
},
{
    verse:"Never chased, there's someone out there waiting for you."
},
{
    verse:"Never question your worth just because someone else couldn't see it."
},
{
    verse:"Loneliness is the price you pay when you start to improve yourself."
},
{
    verse:"If someone is trying to bring you down, They are already below you."
},
{
    verse:"Be valuable not available."
},
{
    verse:"happiness is not about getting all you want, It is about enjoying all you have."
},
{
    verse:"A smooth sea never made a skilled sailor."
},
{
    verse:"Don't trip over what's now behind you."
},
{
    verse:"No risk, No story."
},
{
    verse:"Take the risk, Don't let the unknown stop you from progressing."
},
{
    verse:"Growth isn't a straight line."
},
{
    verse:"Don't Worry To Much For The Life That Can End Anytime."
},
{
    verse:"Feel Everything To Feel Nothing."
},
{
    verse:"Weak people revenge, Strong people forgive, intelligent people ignore.",
    ref:"Einstein"
}
];

const random = Math.floor(Math.random()*verses.length);

document.getElementById("verse").innerHTML = `❝ ${verses[random].verse} ❞`;
if(verses[random].ref){
document.getElementById("reference").innerHTML = "— " + verses[random].ref;
} else {
document.getElementById("reference").innerHTML = "";
}