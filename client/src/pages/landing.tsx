import { Button } from "@/components/ui/button";

export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Background with spiritual pattern */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1582510003544-4d00b7f74220?ixlib=rb-4.0.3&auto=format&fit=crop&w=390&h=844" 
          alt="Golden temple at sunrise" 
          className="w-full h-full object-cover" 
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/40 via-secondary/30 to-background/95"></div>
      </div>
      
      <div className="relative z-10 flex-1 flex flex-col justify-between p-6">
        {/* Logo and Title */}
        <div className="flex-1 flex flex-col justify-center items-center text-center">
          <div className="floating mb-8">
            <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center temple-shadow mb-6">
              <svg className="w-12 h-12 text-primary-foreground" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L2 9v11a1 1 0 001 1h18a1 1 0 001-1V9L12 2zm8 18H4v-9l8-6 8 6v9zm-8-7a2 2 0 11-4 0 2 2 0 014 0z"/>
              </svg>
            </div>
          </div>
          
          <h1 className="text-4xl font-bold text-foreground mb-2">Navagranav AR</h1>
          <p className="text-lg text-muted-foreground mb-2 font-devanagari">नवग्रहनव एआर</p>
          <p className="text-base text-muted-foreground px-4 leading-relaxed">
            Your Digital Pilgrimage Companion for Ujjain's Sacred Journey
          </p>
        </div>
        
        {/* Authentication Options */}
        <div className="space-y-4">
          <Button 
            size="lg" 
            className="w-full py-4 spiritual-gradient text-primary-foreground temple-shadow"
            onClick={() => window.location.href = '/api/login'}
            data-testid="button-enter-app"
          >
            Begin Your Pilgrimage
          </Button>
          
          <p className="text-xs text-muted-foreground text-center px-4 leading-relaxed">
            By continuing, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    </div>
  );
}
