import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Eye, CheckCircle, XCircle } from "lucide-react";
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

const IdeaSubmittedPage = () => {
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedIdea, setSelectedIdea] = useState<Idea | null>(null);

  useEffect(() => {
    const fetchIdeas = async () => {
      try {
        const response = await fetch('/api/ideas/all');
        if (!response.ok) {
          throw new Error('Failed to fetch ideas');
        }

        const ideasData = await response.json();

        const formattedIdeas: Idea[] = ideasData.map((idea: any) => ({
          id: idea._id,
          title: idea.title,
          description: idea.description,
          submittedBy: idea.submittedBy?.name || idea.submittedBy?.email || 'Unknown User',
          submittedAt: new Date(idea.createdAt).toLocaleDateString(),
          status: idea.approved ? "approved" : "pending",
          category: idea.category || "General"
        }));

        setIdeas(formattedIdeas);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching ideas:", error);
        setLoading(false);
      }
    };

    fetchIdeas();
  }, []);

  const getStatusText = (status: string) => {
    switch (status) {
      case "approved":
        return <span className="text-green-500">Approved</span>;
      case "rejected":
        return <span className="text-red-500">Rejected</span>;
      default:
        return <span className="text-gray-500">Pending</span>;
    }
  };

  const handleApprove = async (id: string) => {
    try {
      const response = await fetch(`/api/ideas/approve/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error('Failed to approve idea');
      }

      // Update local state
      setIdeas(ideas.map(idea =>
        idea.id === id ? { ...idea, status: "approved" } : idea
      ));
    } catch (error) {
      console.error('Error approving idea:', error);
    }
  };

  const handleReject = (id: string) => {
    // For now, just update local state since there's no reject API
    setIdeas(ideas.map(idea =>
      idea.id === id ? { ...idea, status: "rejected" } : idea
    ));
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Submitted Ideas</h1>
        <div className="text-sm text-gray-500">
          Total Ideas: {ideas.length}
        </div>
      </div>

      <div className="grid gap-6">
        {ideas.map((idea) => (
          <Card key={idea.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl">{idea.title}</CardTitle>
                {getStatusText(idea.status)}
              </div>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span>By: {idea.submittedBy}</span>
                <span>•</span>
                <span>Submitted: {idea.submittedAt}</span>
                <span>•</span>
                <span>Category: {idea.category}</span>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">{idea.description}</p>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedIdea(idea)}
                >
                  <Eye className="w-4 h-4 mr-2" />
                  View Details
                </Button>
                {idea.status === "pending" && (
                  <>
                    <Button
                      variant="default"
                      size="sm"
                      className="bg-green-600 hover:bg-green-700"
                      onClick={() => handleApprove(idea.id)}
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Approve
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleReject(idea.id)}
                    >
                      <XCircle className="w-4 h-4 mr-2" />
                      Reject
                    </Button>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Modal for idea details */}
      {selectedIdea && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <Card className="w-full max-w-2xl mx-4">
            <CardHeader>
              <CardTitle>{selectedIdea.title}</CardTitle>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span>By: {selectedIdea.submittedBy}</span>
                <span>•</span>
                <span>Submitted: {selectedIdea.submittedAt}</span>
                <span>•</span>
                <span>Category: {selectedIdea.category}</span>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4">{selectedIdea.description}</p>
            </CardContent>
            <div className="p-6 border-t">
              <Button
                variant="outline"
                onClick={() => setSelectedIdea(null)}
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

export default IdeaSubmittedPage;
