import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import UploadBox from "../components/UploadBox";
import HistoryList from "../components/HistoryList";
import api from "../api/axios";

import { Card, CardContent } from "@/components/ui/card";

function Dashboard() {
  const navigate = useNavigate();
  const [refreshHistory, setRefreshHistory] = useState(false);

  // 🔒 Protect route
  useEffect(() => {
    const checkAuth = async () => {
      try {
        await api.get("/auth/me");
      } catch {
        navigate("/");
      }
    };

    checkAuth();
  }, [navigate]);

  // 🔄 Trigger history reload
  const handleUploadSuccess = () => {
    setRefreshHistory((prev) => !prev);
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-8">

        {/* Tools */}
        <section>
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
            Tools
          </h2>

          <div className="grid md:grid-cols-2 gap-4">

            <Card>
              <CardContent className="p-4">
                <UploadBox
                  endpoint="/files/compress"
                  label="Compress File"
                  onUploadSuccess={handleUploadSuccess}
                />
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <UploadBox
                  endpoint="/files/decompress"
                  label="Decompress File"
                  onUploadSuccess={handleUploadSuccess}
                />
              </CardContent>
            </Card>

          </div>
        </section>

        {/* History */}
        <section>
          <Card>
            <CardContent className="p-6">
              <HistoryList refresh={refreshHistory} />
            </CardContent>
          </Card>
        </section>

      </main>
    </div>
  );
}

export default Dashboard;