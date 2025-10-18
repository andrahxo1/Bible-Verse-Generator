let isDark = false; 
document.getElementById("togglebtn").onclick = function(){
  if(!isDark){
    document.body.style.backgroundColor ="black";
    document.body.style.color="white";
    document.getElementById("togglebtn").innerText ="🌙"
  }
  else{
    document.body.style.backgroundColor ="white";
    document.body.style.color = "black";
    document.getElementById("togglebtn").innerText ="☀️"
  }
  isDark = !isDark;
};

const verses = [
  { text: "The Lord will fight for you; you need only to be still.", reference: "Exodus 14:14" },
  { text: "Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.", reference: "Joshua 1:9" },
  { text: "Cast all your anxiety on Him because He cares for you.", reference: "1 Peter 5:7" },
  { text: "I can do all things through Christ who strengthens me.", reference: "Philippians 4:13" },
  { text: "The Lord is my shepherd; I shall not want.", reference: "Psalm 23:1" },
  { text: "The Lord is close to the brokenhearted and saves those who are crushed in spirit.", reference: "Psalm 34:18" },
  { text: "For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future.", reference: "Jeremiah 29:11" },
  { text: "The name of the Lord is a strong tower; the righteous run to it and are safe.", reference: "Proverbs 18:10" },
  { text: "God is within her, she will not fall; God will help her at break of day.", reference: "Psalm 46:5" },
  { text: "Even though I walk through the darkest valley, I will fear no evil, for you are with me.", reference: "Psalm 23:4" },
  { text: "My grace is sufficient for you, for my power is made perfect in weakness.", reference: "2 Corinthians 12:9" },
  { text: "Let all that you do be done in love.", reference: "1 Corinthians 16:14" }
];
const verseBtn = document.getElementById("quotebtn");
const para = document.getElementById("paraBox");
verseBtn.onclick = function(){
  const randomIndex = Math.floor(Math.random() * verses.length);
  const randomVerse =
        verses[randomIndex];
  para.innerText=`${randomVerse.text} - ${randomVerse.reference}`;
}
