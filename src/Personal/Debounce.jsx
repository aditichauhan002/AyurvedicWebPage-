import React from "react";

const Debounce = () => {
  useEffect(() => {
    const timeout = setTimeout(() => {
      const res = fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(),
        credentials: "include",
      });
    }, 5000);
  });
  return (
    <>
      <input type="text" placeholder="Search here..." />
    </>
  );
};

export default Debounce;
