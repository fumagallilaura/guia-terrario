import { Heart, Droplets, Sun, ThermometerSun, AlertCircle, Leaf } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      {/* Decorative Elements */}
      <div className="fixed top-10 left-10 text-sage/20 animate-float" style={{ animationDelay: '0s' }}>
        <Leaf size={48} />
      </div>
      <div className="fixed top-40 right-20 text-moss/20 animate-float" style={{ animationDelay: '1s' }}>
        <Leaf size={32} />
      </div>
      <div className="fixed bottom-40 left-20 text-sage/20 animate-float" style={{ animationDelay: '2s' }}>
        <Leaf size={40} />
      </div>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24 text-center">
        <div className="max-w-3xl mx-auto space-y-6 animate-fade-in-up">
          <h1 className="text-6xl md:text-8xl font-script text-gradient mb-4">
            Laura e Victória
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground font-serif">
            06 de Dezembro de 2025
          </p>
          <div className="flex justify-center my-8">
            <Heart className="text-terracotta animate-breathe" size={48} />
          </div>
          <p className="text-lg md:text-xl text-foreground/80 leading-relaxed">
            Assim como cuidamos uma da outra, queremos que você cuide dessa plantinha.
            <br />
            Que ela cresça, floresça e seja uma memória viva do nosso amor.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="container mx-auto px-4 py-12">
        <Card className="max-w-3xl mx-auto bg-card/80 backdrop-blur border-2 border-sage/30 shadow-xl">
          <CardContent className="p-8 md:p-12 space-y-4">
            <h2 className="text-4xl md:text-5xl font-script text-accent text-center mb-6">
              Seu Mini Mundo Verde
            </h2>
            <p className="text-lg text-foreground/80 leading-relaxed">
              O terrário que você está levando é como um pequeno ecossistema fechado – um mundinho 
              onde a plantinha cria sua própria chuva, recicla sua água e vive em harmonia perfeita. 
              É quase mágico! ✨
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed">
              Esse presentinho foi escolhido com muito carinho porque, assim como nosso amor, 
              queremos que seja algo que dure, cresça e traga alegria todos os dias. 
              Obrigada por estar presente nesse dia tão especial para nós! 💚
            </p>
          </CardContent>
        </Card>
      </section>

      {/* Care Guide Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-script text-center text-accent mb-12">
            Como Fazer Seu Amor Crescer
            <br />
            <span className="text-2xl md:text-3xl text-muted-foreground">(e a plantinha também!)</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Light */}
            <Card className="bg-card/80 backdrop-blur border-2 border-sage/30 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <CardContent className="p-8 text-center space-y-4">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-4">
                  <Sun className="text-primary" size={40} />
                </div>
                <h3 className="text-2xl font-script text-accent">Luz</h3>
                <p className="text-foreground/80 leading-relaxed">
                  Seu terrário adora claridade! Coloque-o perto de uma janela, mas sem sol direto 
                  (senão ele vai "cozinhar" lá dentro 😅). Pense como se fosse você: gosta de luz natural, 
                  mas não de ficar torrando no sol, né?
                </p>
              </CardContent>
            </Card>

            {/* Water */}
            <Card className="bg-card/80 backdrop-blur border-2 border-sage/30 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <CardContent className="p-8 text-center space-y-4">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-4">
                  <Droplets className="text-primary" size={40} />
                </div>
                <h3 className="text-2xl font-script text-accent">Água</h3>
                <p className="text-foreground/80 leading-relaxed">
                  Aqui está o segredo: <strong>menos é mais!</strong> Se o vidro estiver sequinho por dentro 
                  (sem gotinhas), borrife uma ou duas vezes com água. <strong>Gotículas no vidro são normais!</strong>
                </p>
              </CardContent>
            </Card>

            {/* Temperature */}
            <Card className="bg-card/80 backdrop-blur border-2 border-sage/30 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <CardContent className="p-8 text-center space-y-4">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-4">
                  <ThermometerSun className="text-primary" size={40} />
                </div>
                <h3 className="text-2xl font-script text-accent">Temperatura</h3>
                <p className="text-foreground/80 leading-relaxed">
                  Seu terrário prefere um clima ameno, tipo 18-25°C. Evite lugares muito quentes 
                  (perto de aquecedor) ou muito frios (ar-condicionado direto). Conforto é a chave! 🌡️
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* SOS Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <AlertCircle className="inline-block text-terracotta mb-4" size={48} />
            <h2 className="text-4xl md:text-5xl font-script text-accent">
              S.O.S. Terrário
            </h2>
            <p className="text-lg text-muted-foreground mt-2">
              Calma, tudo tem solução! Aqui estão os "socorros" mais comuns:
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="item-1" className="bg-card/80 backdrop-blur border-2 border-sage/30 rounded-lg px-6">
              <AccordionTrigger className="text-lg font-serif hover:text-accent">
                🌊 Tem água acumulada no fundo do terrário
              </AccordionTrigger>
              <AccordionContent className="text-foreground/80 pt-4">
                Isso significa que tem água demais! Abra a tampa e deixe o excesso evaporar. 
                É como abrir a janela do quarto quando tá muito abafado. Depois feche de novo e observe nos 
                próximos dias. Lembre-se: gotículas no vidro são normais e fazem parte do ciclo de água do 
                terrário, só precisa abrir se tiver água líquida acumulada no fundo!
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="bg-card/80 backdrop-blur border-2 border-sage/30 rounded-lg px-6">
              <AccordionTrigger className="text-lg font-serif hover:text-accent">
                🍂 As folhas estão ficando amarelas ou marrons
              </AccordionTrigger>
              <AccordionContent className="text-foreground/80 pt-4">
                Provavelmente está pegando sol direto ou muito calor. Mude o terrário para um 
                lugar mais fresquinho e com luz indireta. Se tiver folhas muito danificadas, 
                pode remover delicadamente com uma pinça. A plantinha vai se recuperar! 💚
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="bg-card/80 backdrop-blur border-2 border-sage/30 rounded-lg px-6">
              <AccordionTrigger className="text-lg font-serif hover:text-accent">
                🏜️ Tudo está muito seco e sem vida
              </AccordionTrigger>
              <AccordionContent className="text-foreground/80 pt-4">
                Hora de dar um golinho de água! Use um borrifador e dê 2-3 borrifadas no substrato 
                (a terrinha). Não encharque, só deixe levemente úmido. Em alguns dias você verá 
                a diferença. A terra deve ficar úmida ao toque, mas não molhada.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="bg-card/80 backdrop-blur border-2 border-sage/30 rounded-lg px-6">
              <AccordionTrigger className="text-lg font-serif hover:text-accent">
                🍄 Apareceu mofo ou fungo branco
              </AccordionTrigger>
              <AccordionContent className="text-foreground/80 pt-4">
                Calma, é comum no início! Isso acontece quando tem umidade + material orgânico. 
                Abra a tampa, remova delicadamente o fungo com um papel e deixe arejar por um dia. 
                Reduza um pouco a rega. É temporário e não vai matar sua plantinha!
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-16 text-center">
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="flex justify-center gap-2">
            <Heart className="text-terracotta animate-float" size={32} style={{ animationDelay: '0s' }} />
            <Heart className="text-terracotta animate-float" size={32} style={{ animationDelay: '0.5s' }} />
            <Heart className="text-terracotta animate-float" size={32} style={{ animationDelay: '1s' }} />
          </div>
          <p className="text-xl md:text-2xl text-foreground/80 leading-relaxed font-serif">
            Que essa plantinha seja um lembrete diário de que amor é cuidado, 
            paciência e crescimento. Assim como ela, nosso amor também precisa de luz, 
            carinho e atenção para florescer.
          </p>
          <p className="text-2xl md:text-3xl font-script text-accent">
            Com todo nosso amor,
            <br />
            Laura & Victória
          </p>
          <p className="text-sm text-muted-foreground mt-8">
            06 de Dezembro de 2025 • Um dia para sempre 💚
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
