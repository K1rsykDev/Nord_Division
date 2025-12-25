import { Header } from "@/components/Header";
import { ReportForm } from "@/components/ReportForm";

const Index = () => {
  return (
    <div className="min-h-screen bg-background bg-grid">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-3xl">
        <ReportForm />
      </main>

      <footer className="border-t border-border bg-card/30 py-6 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground">
            Nord Division © {new Date().getFullYear()} • Система звітування складу
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
