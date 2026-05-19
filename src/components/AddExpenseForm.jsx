import { useState } from 'react';

export default function AddExpenseForm() {
  // State variables to hold form data
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  
  // State variables for feedback messages
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = (e) => {
    // Prevent the page from reloading on form submit
    e.preventDefault();
    
    // Reset previous messages
    setError('');
    setSuccess('');

    // --- Validation Logic ---

    // 1. Check if amount is empty
    if (!amount) {
      setError('Amount is required.');
      return;
    }
    
    // 2. Check if amount is negative
    if (parseFloat(amount) < 0) {
      setError('Amount cannot be negative.');
      return;
    }

    // 3. Check if description is missing (or just empty spaces)
    if (!description.trim()) {
      setError('Description is required.');
      return;
    }

    // --- If validation passes ---
    setSuccess('Expense validated successfully! (Ready to save to database)');
    
    // Normally, this is where you would send data to Supabase:
    // await supabase.from('expenses').insert([{ amount, description }])

    // Clear the form fields after successful submission
    setAmount('');
    setDescription('');
  };

  return (
    <div className="border border-gray-300 p-6 rounded-lg max-w-md mx-auto mt-6 bg-white shadow-sm">
      <h2 className="text-xl font-bold mb-4 text-gray-800">Add Expense</h2>
      
      {/* Display error or success messages */}
      {error && <p className="text-red-500 font-bold mb-3">{error}</p>}
      {success && <p className="text-green-500 font-bold mb-3">{success}</p>}
      
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label className="text-sm font-semibold text-gray-700">Amount ($):</label>
          <input 
            type="number" 
            value={amount} 
            onChange={(e) => setAmount(e.target.value)} 
            placeholder="0.00"
            className="w-full mt-1 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        <div>
          <label className="text-sm font-semibold text-gray-700">Description:</label>
          <input 
            type="text" 
            value={description} 
            onChange={(e) => setDescription(e.target.value)} 
            placeholder="What was this expense for?"
            className="w-full mt-1 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        
        <button 
          type="submit" 
          className="mt-2 p-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded transition-colors"
        >
          Submit Expense
        </button>
      </form>
    </div>
  );
}
