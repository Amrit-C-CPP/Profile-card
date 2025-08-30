import ProfileCard from "./components/ProfileCard";
import myPhoto from "./assets/myPhoto.jpg";  // Import your local image
function App() {
  return (
    <div className="centered-div">
      <ProfileCard 
        name="Amrit Kumar" 
        role="Computer Science Student" 
        image={myPhoto}  // Using local image
      />
    </div>
  );
}
export default App;
