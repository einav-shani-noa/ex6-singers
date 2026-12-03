const singers = [
  {
    id: 1,
    name: "אודיה",
    gender: "female",
    year: 2001,
    description: `אודיה אזולאי נולדה וגדלה בבת ים בבית דתי ולמדה בבית ספר דתי. בסביבות גיל 11 התרחקה מהדת ועברה לבית ספר חילוני, ואחרי כמה שנים החלה להתקרב שוב אל הדת. באוקטובר 2019 התגייסה לצה"ל.`,
    pic: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Odeya.jpg/250px-Odeya.jpg"
  },
  {
    id: 2,
    name: "יסמין מועלם",
    gender: "female",
    year: 1995,
    description: `מועלם נולדה בירושלים לאב מוזיקאי, וגדלה ביפו. בנעוריה למדה בתיכון לאמנויות תלמה ילין. בשנת 2018 זכתה במקום הראשון בתחרות "שירימון" יחד עם אורי ברינקר.`,
    pic: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Jasmin_Moallem.jpg/500px-Jasmin_Moallem.jpg"
  },
  {
    id: 3,
    name: "נועה קירל",
    gender: "female",
    year: 2001,
    description: `קירל נולדה וגדלה ברעננה. בגיל 10 התמודדה בתוכנית המציאות "בית ספר למוסיקה", ובגיל 13 הופיעה בקמפיין לחברת הטיפוח Careline.`,
    pic: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/1_Noa_Kirel.jpg/250px-1_Noa_Kirel.jpg"
  },
  {
    id: 4,
    name: "עדן בן זקן",
    gender: "female",
    year: 1994,
    description: `עדן בן זקן היא זמרת-יוצרת, מלחינה ושחקנית ישראלית. התפרסמה בעונה הראשונה של "אקס פקטור ישראל", שם הגיעה למקום השני.`,
    pic: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Eden_Ben_Zaken_3.jpg/500px-Eden_Ben_Zaken_3.jpg"
  },
  {
    id: 5,
    name: "עומר אדם",
    gender: "male",
    year: 1993,
    description: `אדם נולד בקרוליינה הצפונית שבארצות הברית, ובגיל שלוש חזר עם משפחתו לישראל. בשנת 2005 השתתף בתחרות "שיר נולד". אחיו הם הזמרים רואי וגל אדם.`,
    pic: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/%D7%A2%D7%95%D7%9E%D7%A8_%D7%90%D7%93%D7%9D_%D7%A6%D7%99%D7%9C%D7%95%D7%9D_%D7%A9%D7%99_%D7%A4%D7%A8%D7%A0%D7%A7%D7%95.jpg/330px-%D7%A2%D7%95%D7%9E%D7%A8_%D7%90%D7%93%D7%9D_%D7%A6%D7%99%D7%9C%D7%95%D7%9D_%D7%A9%D7%99_%D7%A4%D7%A8%D7%A0%D7%A7%D7%95.jpg"
  },
  {
    id: 6,
    name: "אושר כהן",
    gender: "male",
    year: 1998,
    description: `כהן נולד וגדל בקריית ביאליק במשפחה מוזיקלית. בגיל חמש החל ללמוד בקונסרבטוריון, ולמד לנגן בפסנתר, בגלמה, גיטרה, קלרינט וכינור. בגיל 11 החל להופיע כקלידן מלווה.`,
    pic: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/%D7%90%D7%95%D7%A9%D7%A8_%D7%9B%D7%94%D7%9F.jpg/500px-%D7%90%D7%95%D7%A9%D7%A8_%D7%9B%D7%94%D7%9F.jpg"
  },
  {
    id: 7,
    name: "סטטיק",
    gender: "male",
    year: 1990,
    description: `לירז רוסו, המוכר בשם הבמה "סטטיק", הוא זמר פופ וראפר ישראלי. היה חבר בצמד "סטטיק ובן-אל", שהוציא להיטים כמו "טודו בום", "כביש החוף" ו"ברבי".`,
    pic: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/1_Static.jpg/250px-1_Static.jpg"
  },
  {
    id: 8,
    name: "עדן חסון",
    gender: "male",
    year: 1994,
    description: `עדן חסון הוא זמר-יוצר, פזמונאי, מלחין ומפיק מוזיקלי ישראלי שגדל בפרדס חנה. זכה בפרס אקו"ם לשנת 2018 על סינגל הבכורה שלו "שמישהו יעצור אותי".`,
    pic: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Eden_hason.jpg/250px-Eden_hason.jpg"
  }
];
