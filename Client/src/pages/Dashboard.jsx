import Navbar from "../Components/Navbar";
import ExpenseForm from "../Components/ExpenseForm";
import ExpenseList from "../Components/ExpenseList";
import Summary from "../Components/Summary";
import Footer from "../Components/Footer";

const Dashboard = () => {
  return (
    <>
      <Navbar />
      <div className="container">
        <Summary />
        <ExpenseForm />
        <ExpenseList />
        <Footer/>
      </div>
    </>
  );
};

export default Dashboard;
