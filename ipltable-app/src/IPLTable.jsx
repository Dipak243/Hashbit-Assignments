import React, { useEffect, useState } from "react";

function IPLTable() {

  const [teams, setTeams] = useState([]);

  useEffect(() => {
    fetch("https://my-json-server.typicode.com/FreSauce/json-ipl/data")
      .then((res) => res.json())
      .then((data) => {

        // sort by NRR in ascending order
        const sortedData = data.sort((a, b) => a.NRR - b.NRR);

        setTeams(sortedData);
      });
  }, []);

  return (
    <div style={{textAlign:"center", marginTop:"40px"}}>
      <h2>IPL 2022 Points Table</h2>

      <table border="1" align="center" cellPadding="10">
        <thead>
          <tr>
            <th>Team</th>
            <th>Matches</th>
            <th>Won</th>
            <th>Lost</th>
            <th>NRR</th>
            <th>Points</th>
          </tr>
        </thead>

        <tbody>
          {teams.map((team, index) => (
            <tr key={index}>
              <td>{team.Team}</td>
              <td>{team.Matches}</td>
              <td>{team.Won}</td>
              <td>{team.Lost}</td>
              <td>{team.NRR}</td>
              <td>{team.Points}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default IPLTable;