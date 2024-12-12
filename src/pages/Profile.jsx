import { useEffect, useState } from "react";
import { getAuth, onAuthStateChanged, updateProfile } from "firebase/auth";
import { app } from "../firebase/firebase.config";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Link, useNavigate } from "react-router-dom";
import Loading from "./Loading";
import { Helmet } from "react-helmet";

const Profile = () => {
  const auth = getAuth(app);
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [name, setName] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, [auth]);

  useEffect(() => {
    if (user) {
      setName(user.displayName || "");
      setPhotoURL(user.photoURL || "");
      setEmail(user.email);
    }
  }, [user]);

  const handleSaveChanges = () => {
    if (user) {
      updateProfile(user, {
        displayName: name,
        photoURL: photoURL,
      })
        .then(() => {
          toast.success("Profile updated successfully!", {
            position: "top-center",
          });
          setTimeout(() => {
            navigate("/"); 
          }, 2000);
        })
        .catch((error) => {
          setError(error.message);
          toast.error("Failed to update profile. Please try again.", {
            position: "top-center",
          });
        });
    }
  };

  if (isLoading) {
    return <Loading />;
  }

  if (!user) {
    return (
      <div className="max-w-lg mx-auto p-6 bg-white shadow-lg rounded-lg my-36">
        <Helmet>
          <title>Profile</title>
        </Helmet>
        <h1 className="text-2xl font-bold text-center mb-6">Your Profile</h1>
        <p className="text-center text-gray-600">
          You are not logged in. Please <Link to="/login" className="text-blue-600">log in</Link> to view and edit your profile.
        </p>
      </div>
    );
  }

  return (
    <div className="w-3/5 mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg my-10 sm:w-2/5 sm:p-4">
      <Helmet>
        <title>Profile</title>
      </Helmet>
      <h1 className="text-2xl font-bold text-center mb-6">Your Profile</h1>
      {error && <p className="text-red-500 text-center mb-4">{error}</p>}
      <div className="flex justify-center mb-6">
        <img
          src={photoURL || "https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp&f=y"}
          alt="User"
          className="w-24 h-24 rounded-full border-4 border-primary shadow-md"
        />
      </div>
      <div className="mb-4">
        <p className="text-gray-700 font-medium">
          <strong>Email:</strong> {email}
        </p>
      </div>
      <div className="form-control mb-4">
        <label className="label">
          <span className="label-text font-medium">Name</span>
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="input input-bordered w-full"
        />
      </div>
      <div className="form-control mb-6">
        <label className="label">
          <span className="label-text font-medium">Profile Picture URL</span>
        </label>
        <input
          type="text"
          value={photoURL}
          onChange={(e) => setPhotoURL(e.target.value)}
          className="input input-bordered w-full"
        />
      </div>
      <button
        onClick={handleSaveChanges}
        className="btn btn-primary w-full"
      >
        Save Changes
      </button>
      <ToastContainer />
    </div>
  );
};

export default Profile;
