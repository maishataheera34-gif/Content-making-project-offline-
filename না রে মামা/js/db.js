let db;
const dbName = "NareMamaDB";

// ডাটাবেস ওপেন করা 
const request = indexedDB.open(dbName, 2);

request.onupgradeneeded = (e) => {
    const db = e.target.result;
    if (!db.objectStoreNames.contains("universalStore")) {
        db.createObjectStore("universalStore", { keyPath: "id", autoIncrement: true });
    }
    if (!db.objectStoreNames.contains("categoryStore")) {
        db.createObjectStore("categoryStore", { keyPath: "id", autoIncrement: true });
    }
};

request.onsuccess = (e) => {
    db = e.target.result;
    console.log("Database Connected! ✅");
};

// নতুন ক্যাটাগরি যোগ করার ফাংশন 📁
function addCategoryToDB(catName, callback) {
    const transaction = db.transaction(["categoryStore"], "readwrite");
    const store = transaction.objectStore("categoryStore");
    
    // ডুপ্লিকেট চেক করা
    const checkRequest = store.getAll();
    checkRequest.onsuccess = () => {
        const exists = checkRequest.result.some(c => c.name === catName);
        if (exists) {
            alert("মামা, এই ক্যাটাগরি তো আগেই আছে!");
            return;
        }
        store.add({ name: catName });
        transaction.oncomplete = () => {
            if (callback) callback();
        };
    };
}

// ফুল ক্যাপশন সেভ করার ফাংশন 💾
function saveData(obj, isLast = true) {
    const transaction = db.transaction(["universalStore"], "readwrite");
    const store = transaction.objectStore("universalStore");

    // আমরা সরাসরি অবজেক্টটি সেভ করছি (যাতে tag এবং data থাকে)
    store.add(obj);

    transaction.oncomplete = () => {
        if (isLast) {
            alert("মামা, কেল্লা ফতে! সব সেভ হয়েছে। 🚀");
        }
    };
}