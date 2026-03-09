import React, { useState } from "react";
import { useQuery } from "@apollo/client";
import { GET_ITEMS } from "./query";

export default function App() {
  const [filter, setFilter] = useState("");

  const { data } = useQuery(GET_ITEMS, {
    variables: { filter },
    skip: !filter
  });

  return (
    <div>
      <input
        placeholder="filter"
        onChange={(e) => setFilter(e.target.value)}
      />

      {data?.items?.map((item) => (
        <div key={item.id}>{item.name}</div>
      ))}
    </div>
  );
}
