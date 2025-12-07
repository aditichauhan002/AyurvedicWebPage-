import React from "react";
import { useState, useEffect } from "react";
const ApiDataFetcher = () => {
  const [title, setTitle] = useState([]);
  useEffect(() => {
    async function fetchData() {
      const res = await fetch("https://jsonplaceholder.typicode.com/posts");
      const data = await res.json();
      setTitle(data);
    }
    fetchData();
  },[]);
  return (
  <>
    <h2>Post Titles</h2>
    <ul>
        {
            title.slice(0,10).map((posts)=>(
                <li key={posts.id}>{posts.title}</li>
            ))
        }
    </ul>
  </>
  )
};

export default ApiDataFetcher;
