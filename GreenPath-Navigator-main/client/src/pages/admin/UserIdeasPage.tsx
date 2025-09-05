import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Eye, Trophy, Award, Star } from "lucide-react";
import Loader from "@/components/Loader";

interface Idea {
  id: string;
  title: string;
  description: string;
  submittedBy: string;
  submittedAt: string;
  status: "pending" | "approved" | "rejected";
  category: string;
}

interface UserRanking {
  username: string;
  ideaCount: number;
  approvedCount: number;
  ideas: Idea[];
  rank: number;
}

const UserIdeasPage = () => {
  const [userRankings, setUserRankings] = useState<UserRanking[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState<UserRanking | null>(null);

  useEffect(() => {
    const fetchIdeasAndRankUsers = async () => {
      try {
        // Fetch all ideas from the backend API
        const response = await fetch('/api/ideas/all');
        if (!response.ok) {
          throw new Error('Failed to fetch ideas');
        }
        
        const ideasData = await response.json();
        
        // Group ideas by user and calculate rankings
        const userMap = new Map<string, UserRanking>();
        
        ideasData.forEach((idea: any) => {
          const username = idea.submittedBy?.name || idea.submittedBy?.email || 'Unknown User';
          
          if (!userMap.has(username)) {
            userMap.set(username, {
              username: username,
              ideaCount: 0,
              approvedCount: 0,
              ideas: [],
              rank: 0
            });
          }
          
          const user = userMap.get(username)!;
          user.ideaCount++;
          if (idea.approved) {
            user.approvedCount++;
          }
          user.ideas.push({
            id: idea._id,
            title: idea.title,
            description: idea.description,
            submittedBy: username,
            submittedAt: new Date(idea.createdAt).toLocaleDateString(),
            status: idea.approved ? "approved" : "pending",
            category: idea.category || "General"
          });
        });

        // Convert to array and sort by idea count (descending)
        const rankings = Array.from(userMap.values())
          .sort((a, b) => b.ideaCount - a.ideaCount)
          .map((user, index) => ({
            ...user,
            rank: index + 1
          }));

        setUserRankings(rankings);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching ideas:", error);
        setLoading(false);
      }
    };

    fetchIdeasAndRankUsers();

    // Add polling to refresh ideas every 10 seconds
    const intervalId = setInterval(fetchIdeasAndRankUsers, 10000);

    return () => clearInterval(intervalId);
  }, []);

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-6 h-6 text-yellow-500" />;
      case 2:
        return <Award className="w-5 h-5 text-gray-400" />;
      case 3:
        return <Star className="w-5 h-5 text-orange-400" />;
      default:
        return <span className="text-lg font-bold text-gray-600">#{rank}</span>;
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">User Ideas Ranking</h1>
        <div className="text-sm text-gray-500">
          Total Users: {userRankings.length}
        </div>
      </div>

      <div className="grid gap-6">
        {userRankings.map((user) => (
          <Card key={user.username} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  {getRankIcon(user.rank)}
                  <CardTitle className="text-xl">{user.username}</CardTitle>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
                    Total Ideas: {user.ideaCount}
                  </span>
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full">
                    Approved: {user.approvedCount}
                  </span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                {user.ideas.slice(0, 3).map((idea) => (
                  <div key={idea.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div>
                      <h4 className="font-medium text-gray-900">{idea.title}</h4>
                      <p className="text-sm text-gray-500">{idea.category}</p>
                    </div>
                    <span className={`px-2 py-1 rounded text-xs ${
                      idea.status === "approved" 
                        ? "bg-green-100 text-green-800" 
                        : "bg-yellow-100 text-yellow-800"
                    }`}>
                      {idea.status}
                    </span>
                  </div>
                ))}
                {user.ideas.length > 3 && (
                  <p className="text-sm text-gray-500 text-center">
                    +{user.ideas.length - 3} more ideas...
                  </p>
                )}
              </div>
              <div className="mt-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedUser(user)}
                >
                  <Eye className="w-4 h-4 mr-2" />
                  View All Ideas
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Modal for user details */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-4xl mx-4 max-h-96 overflow-y-auto">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{selectedUser.username}'s Ideas</CardTitle>
                <div className="flex items-center gap-4 text-sm">
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
                    Total: {selectedUser.ideaCount}
                  </span>
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full">
                    Approved: {selectedUser.approvedCount}
                  </span>
                  <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full">
                    Rank: #{selectedUser.rank}
                  </span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {selectedUser.ideas.map((idea) => (
                  <div key={idea.id} className="p-4 border rounded-lg">
                    <h4 className="font-medium text-gray-900">{idea.title}</h4>
                    <p className="text-sm text-gray-600 mt-1">{idea.description}</p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                      <span>Category: {idea.category}</span>
                      <span>•</span>
                      <span>Submitted: {idea.submittedAt}</span>
                      <span>•</span>
                      <span className={`px-2 py-1 rounded ${
                        idea.status === "approved" 
                          ? "bg-green-100 text-green-800" 
                          : idea.status === "rejected"
                          ? "bg-red-100 text-red-800"
                          : "bg-yellow-100 text-yellow-800"
                      }`}>
                        {idea.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
            <div className="p-6 border-t">
              <Button
                variant="outline"
                onClick={() => setSelectedUser(null)}
              >
                Close
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
};

export default UserIdeasPage;
