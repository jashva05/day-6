import React from "react";
import Team from "./Team";
import "./App.css"; // import CSS

function App() {
  const teamMembers = [
    {
      name: "Durai",
      role: "Frontend Developer",
      photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS93OtoBotASw6MA7T-VkfduWetrDp27Q3Ttg&s",
      linkedin: "https://linkedin.com",
      github: "https://github.com",
    },
    {
      name: "Ram",
      role: "Backend Developer",
      photo: "https://www.shutterstock.com/image-photo/profile-picture-smiling-successful-young-260nw-2040223583.jpg",
      linkedin: "https://linkedin.com",
      github: "https://github.com",
    },
    {
      name: "Wilson",
      role: "UI/UX Designer",
      photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZdtVdm_m3lkavBna_Za0Pr4rprd3uMppukw&s",
      linkedin: "https://linkedin.com",
      github: "https://github.com",
    },
    {
      name: "David ",
      role: "Project Manager",
      photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTNjkaQHLXfokbl1GiKnXl6v7GNgnG8rb3JA&s",
      linkedin: "https://linkedin.com",
      github: "https://github.com",
    },
  ];

  return (
    <div className="app">
      <h1 className="title"> Team Members</h1>
      <Team members={teamMembers} />
    </div>
  );
}

export default App;
