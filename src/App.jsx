import { useState, useEffect } from "react";
import { auth, provider, db } from "./firebase";
import { signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";
import { collection, addDoc, getDocs } from "firebase/firestore";

function App() {
  const [user, setUser] = useState(null);
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [expenses, setExpenses] = useState([]);

  const handleLogin = async () => {
    await signInWithPopup(auth, provider);
  };

  const handleLogout = async () => {
    await signOut(auth);
  };

  const addExpense = async () => {
    if (!amount || !note) return;

    await addDoc(collection(db, "expenses"), {
      userId: user.uid,
      amount: Number(amount),
      note,
      createdAt: new Date(),
    });

    setAmount("");
    setNote("");
    fetchExpenses();
  };

  const fetchExpenses = async () => {
    const data = await getDocs(collection(db, "expenses"));
    const list = data.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setExpenses(list.filter((e) => e.userId === user.uid));
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      if (u) fetchExpenses();
    });
    return () => unsubscribe();
  }, []);

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  if (!user) {
    return (
      <div className="h-screen flex items-center justify-center bg-gradient-to-br from-black to-gray-900 text-white">
        <div className="bg-white/10 backdrop-blur-lg p-10 rounded-2xl shadow-xl text-center">
          <h1 className="text-3xl font-bold mb-6">
            💰 Miku Expense Tracker
          </h1>
          <button
            onClick={handleLogin}
            className="px-6 py-3 bg-green-500 rounded-lg hover:bg-green-600 transition"
          >
            Login with Google
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white p-6">
      <div className="max-w-md mx-auto bg-white/10 backdrop-blur-lg p-6 rounded-2xl shadow-lg">
        <h2 className="text-xl mb-4">
          Welcome, {user.displayName}
        </h2>

        <input
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full p-2 mb-2 rounded bg-gray-800 text-white"
        />

        <input
          placeholder="Note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="w-full p-2 mb-2 rounded bg-gray-800 text-white"
        />

        <button
          onClick={addExpense}
          className="w-full bg-green-500 py-2 rounded mb-2 hover:bg-green-600"
        >
          Add Expense
        </button>

        <button
          onClick={handleLogout}
          className="w-full bg-red-500 py-2 rounded mb-4 hover:bg-red-600"
        >
          Logout
        </button>

        <h3 className="text-lg mb-2">
          Total: 💸 {total} Tk
        </h3>

        <ul>
          {expenses.map((e) => (
            <li
              key={e.id}
              className="bg-gray-800 p-2 mb-2 rounded"
            >
              💵 {e.amount} Tk - {e.note}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;