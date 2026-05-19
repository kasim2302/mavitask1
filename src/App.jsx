import AddExpenseForm from './components/AddExpenseForm';
import DashboardProfile from './components/DashboardProfile';
import './index.css'
function App() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Task 2: Displaying the Profile at the top corner */}
      <DashboardProfile />
      
      {/* Main Content Area */}
      <div className="p-6 max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-2">Expense Dashboard</h1>
        <p className="text-center text-gray-500 mb-8">
          This app demonstrates basic client-side form validation and simple Supabase queries.
        </p>
        
        {/* Task 1: The Add Expense Form */}
        <AddExpenseForm />
      </div>
    </div>
  );
}

export default App;
