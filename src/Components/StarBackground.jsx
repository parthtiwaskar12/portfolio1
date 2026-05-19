import { useEffect, useState } from "react";

//id, size ,x,y,

export const StarBackground = () => {
  const [stars, setStars] = useState([]);
  const [Meteors, setMeteors] = useState([]);

  useEffect(() => {
    generateStars();
    generateMeteors();
  

  const handleResize = () => {
     generateStars();
  };

  window.addEventListener("resize", handleResize);     

  return () => window.removeEventListener("resize", handleResize);
  },[]);

  const generateStars = () => {
    const numberOfStars = Math.floor(
      (window.innerWidth * window.innerHeight) / 4000,
    );
    const newStars = [];
    for (let i = 0; i < numberOfStars; i++) {
      newStars.push({
        id: i,
        size: Math.random() * 3 + 1,
        x: Math.random() * 100,
        y: Math.random() * 100,
        opacity: Math.random() * 0.5 + 0.5,
        AnimationDuration: Math.random() * 4 + 2,
      });
    }
    setStars(newStars);
  };

  const generateMeteors = () => {
    const numberOfMeteors = 4;
    const newMeteors = [];

    for (let i = 0; i < numberOfMeteors; i++) {
      newMeteors.push({
        id: i,
        size: Math.random() * 2 + 1,
        x: Math.random() * 90,
        y: Math.random() * 30,
        delay: Math.random() * 15,
        AnimationDuration: Math.random() * 3 + 3,
      });
    }
    setMeteors(newMeteors);
  };

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {stars.map((star) => (
        <div
          key={star.id}
          className="star animate-pulse-subtle"
          style={{
            width: star.size + "px",
            height: star.size + "px",
            left: star.x + "%",
            top: star.y + "%",
            opacity: star.opacity,
            animationDuration: star.animationDuration + "s",
          }}
        />
      ))}
      {Meteors.map((Meteor) => (
        <div
          key={Meteor.id}
          className="meteor animate-meteor"
          style={{
            width: Meteor.size * 45 + "px",
            height: Meteor.size * 1.5+ "px",
            left: Meteor.x + "%",
            top: Meteor.y + "%",
            animationDelay: Meteor.opacity,
            animationDuration: Meteor.animationDuration + "s",
          }}
        />
      ))}
    </div>
  );
};
