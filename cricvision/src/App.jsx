import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const playersData = [
  { id: 1, name: "Rohit Sharma", role: "Batsman", runs: 10000, average: 48.6 },
  { id: 2, name: "Virat Kohli", role: "Batsman", runs: 13000, average: 57.3 },
  { id: 3, name: "Jasprit Bumrah", role: "Bowler", wickets: 150, economy: 4.5 },
  { id: 4, name: "MS Dhoni", role: "Wicketkeeper", runs: 10500, average: 50.6 }
];

export default function App() {
  const [search, setSearch] = useState("");

  const filtered = playersData.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold mb-4 text-center">🏏 CricVision</h1>

      <div className="flex justify-center mb-6">
        <Input
          placeholder="Search player..."
          className="w-1/2"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((player) => (
          <Card key={player.id} className="rounded-2xl shadow-lg">
            <CardContent className="p-4">
              <h2 className="text-xl font-semibold">{player.name}</h2>
              <p className="text-gray-600">{player.role}</p>
              {player.runs && <p>Runs: {player.runs}</p>}
              {player.average && <p>Average: {player.average}</p>}
              {player.wickets && <p>Wickets: {player.wickets}</p>}
              {player.economy && <p>Economy: {player.economy}</p>}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
