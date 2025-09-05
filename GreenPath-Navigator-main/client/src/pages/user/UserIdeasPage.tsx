import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Loader from "@/components/Loader";

interface Idea {
  id: string;
  title: string;
  description: string;
  submittedBy: string;
  submittedAt: string;
  status: "pending" | "approved" | "rejected";
  category: string;
  votes: number; // Added for ranking
}

const UserIdeasPage = () => {
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call to fetch user ideas
    const fetchIdeas = async () => {
      try {
        // Mock data - replace with actual API call
        const mockIdeas: Idea[] = [
          {
            id: "1",
            title: "Solar Panel Installation Program",
            description: "Implement a community-wide solar panel installation program to reduce carbon footprint.",
            submittedBy: "John Doe",
            submittedAt: "2024-01-15",
            status: "approved",
            category: "Renewable Energy",
            votes: 10
          },
          {
            id: "2",
            title: "Electric Vehicle Charging Stations",
            description: "Install EV charging stations in public parking areas to promote electric vehicle adoption.",
            submittedBy: "Jane Smith",
            submittedAt: "2024-01-14",
            status: "approved",
            category: "Transportation",
            votes: 15
          },
          {
            id: "3",
            title: "Community Garden Initiative",
            description: "Create community gardens in urban areas to promote local food production and green spaces.",
            submittedBy: "Mike Johnson",
            submittedAt: "2024-01-13",
            status: "rejected",
            category: "Community",
            votes: 5
          }
        ];
        
        // Sort ideas by votes in descending order for ranking
        const sortedIdeas = mockIdeas.sort((a, b) => b.votes - a.votes);
        setIdeas(sortedIdeas);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching ideas:", error);
        setLoading(false);
      }
    };

    fetchIdeas();
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">User Ideas</h1>
      <div className="grid gap-6">
        {ideas.map((idea) => (
          <Card key={idea.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="text-xl">{idea.title}</CardTitle>
              <p className="text-gray-500">Votes: {idea.votes}</p>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">{idea.description}</p>
              <p className="text-gray-500">Submitted by: {idea.submittedBy}</p>
              <p className="text-gray-500">Submitted at: {idea.submittedAt}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default UserIdeasPage;
