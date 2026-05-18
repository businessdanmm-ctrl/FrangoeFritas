import { motion } from "motion/react";
import {
  Clock,
  Flame,
  Heart,
  Pizza,
  Rocket,
  Star,
  Timer,
  Facebook,
  Instagram,
  Phone
} from "lucide-react";
import img1 from "../imports/ChatGPT_Image_17_de_mai._de_2026__23_23_51.png";
import img2 from "../imports/ChatGPT_Image_17_de_mai._de_2026__23_24_11.png";
import img3 from "../imports/ChatGPT_Image_17_de_mai._de_2026__23_24_52.png";
import img4 from "../imports/ChatGPT_Image_17_de_mai._de_2026__23_28_08.png";
import produtoEsquerda from "../imports/img_2.jpg";
import produtoDireita from "../imports/frango.jpg";

export default function App() {
  const whatsappNumber = "5575986574144";
  const whatsappLink = `https://wa.me/${whatsappNumber}`;

  return (
    <div className="min-h-screen bg-neutral-950 text-white overflow-x-hidden">
      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${img1})`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-neutral-950" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <motion.h1
              className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tight"
              style={{ fontSize: "clamp(2.5rem, 8vw, 5rem)" }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span className="block text-red-600">O FRANGO MAIS</span>
              <span className="block text-yellow-400">CROCANTE DA CIDADE</span>
            </motion.h1>

            <motion.p
              className="text-lg sm:text-xl md:text-2xl max-w-3xl mx-auto text-gray-200"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Frango empanado sequinho, crocante e fritas douradas feitas na hora.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              <motion.a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 hover:bg-green-700 text-white px-8 sm:px-12 py-4 sm:py-5 rounded-full text-lg sm:text-xl font-black shadow-2xl shadow-green-600/50 transition-all flex items-center gap-3 w-full sm:w-auto justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2,
                  ease: "easeInOut"
                }}
              >
                <Phone className="w-6 h-6" />
                PEDIR NO WHATSAPP
              </motion.a>
            </motion.div>

            <motion.div
              className="flex flex-wrap justify-center gap-4 sm:gap-6 mt-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              {[
                { icon: Rocket, text: "Entrega rápida" },
                { icon: Flame, text: "Feito na hora" },
                { icon: Pizza, text: "Combos promocionais" }
              ].map((badge, idx) => (
                <motion.div
                  key={idx}
                  className="bg-white/10 backdrop-blur-md px-4 sm:px-6 py-3 rounded-full flex items-center gap-2 border border-white/20"
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.15)" }}
                >
                  <badge.icon className="w-5 h-5 text-yellow-400" />
                  <span className="text-sm sm:text-base font-semibold">{badge.text}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* PRODUTOS SECTION */}
      <section className="py-16 sm:py-24 bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4">
              <span className="text-red-600">NOSSOS</span>{" "}
              <span className="text-yellow-400">PRODUTOS</span>
            </h2>
            <p className="text-gray-400 text-lg sm:text-xl">Escolha seu favorito e peça agora!</p>
          </motion.div>

          <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 items-center max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 flex-1">
            {/* Produto Esquerda - R$ 60,00 */}
            <motion.div
              className="bg-neutral-800 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-red-600/20 transition-all duration-300 group"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -8 }}
            >
              <div className="relative h-64 sm:h-80 overflow-hidden">
                <img
                  src={produtoEsquerda}
                  alt="Combo Completo"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-transparent opacity-60" />
              </div>

              <div className="p-6 sm:p-8">
                <h3 className="text-2xl sm:text-3xl font-black text-yellow-400 mb-4">
                  Combo Completo
                </h3>
                <div className="flex justify-between items-center">
                  <span className="text-3xl sm:text-4xl font-black text-red-600">
                    R$ 60,00
                  </span>
                  <motion.a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-600 hover:bg-green-700 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold transition-all shadow-lg text-base sm:text-lg"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Pedir Agora
                  </motion.a>
                </div>
              </div>
            </motion.div>

            {/* Produto Direita - R$ 25,00 */}
            <motion.div
              className="bg-neutral-800 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-red-600/20 transition-all duration-300 group"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -8 }}
            >
              <div className="relative h-64 sm:h-80 overflow-hidden">
                <img
                  src={produtoDireita}
                  alt="Frango Empanado"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-transparent opacity-60" />
              </div>

              <div className="p-6 sm:p-8">
                <h3 className="text-2xl sm:text-3xl font-black text-yellow-400 mb-4">
                  Frango Empanado
                </h3>
                <div className="flex justify-between items-center">
                  <span className="text-3xl sm:text-4xl font-black text-red-600">
                    R$ 25,00
                  </span>
                  <motion.a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-600 hover:bg-green-700 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold transition-all shadow-lg text-base sm:text-lg"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Pedir Agora
                  </motion.a>
                </div>
              </div>
            </motion.div>
            </div>

            {/* Mais Produtos Section */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col items-center gap-6 lg:ml-8"
            >
              <div className="text-center lg:text-left">
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-yellow-400 mb-2">
                  Mais produtos?
                </h3>
                <p className="text-gray-400 text-base sm:text-lg mb-6">
                  Entre em contato pelo WhatsApp
                </p>
              </div>

              <motion.a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 hover:bg-green-700 text-white px-8 sm:px-10 py-4 sm:py-5 rounded-full text-lg sm:text-xl font-black shadow-2xl shadow-green-600/50 transition-all flex items-center gap-3"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2,
                  ease: "easeInOut"
                }}
              >
                <Phone className="w-6 h-6" />
                WhatsApp
              </motion.a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* POR QUE ESCOLHER SECTION */}
      <section className="py-16 sm:py-24 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4">
              <span className="text-yellow-400">POR QUE</span>{" "}
              <span className="text-red-600">ESCOLHER A GENTE?</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                icon: Flame,
                title: "Frango Super Crocante",
                description: "Empanado especial que garante a crocância perfeita"
              },
              {
                icon: Timer,
                title: "Pedido Rápido",
                description: "Atendimento ágil pelo WhatsApp"
              },
              {
                icon: Pizza,
                title: "Fritas Sequinhas",
                description: "Batatas frescas cortadas e fritas na hora"
              },
              {
                icon: Rocket,
                title: "Entrega Eficiente",
                description: "Seu pedido quentinho na sua casa"
              },
              {
                icon: Heart,
                title: "Clientes Satisfeitos",
                description: "Mais de 1000 pedidos com 5 estrelas"
              },
              {
                icon: Star,
                title: "Combos Completos",
                description: "Opções para todos os tamanhos de fome"
              }
            ].map((benefit, idx) => (
              <motion.div
                key={idx}
                className="bg-gradient-to-br from-neutral-800 to-neutral-900 p-6 sm:p-8 rounded-2xl text-center border border-neutral-700 hover:border-red-600 transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-red-600 rounded-full mb-4 sm:mb-6">
                  <benefit.icon className="w-8 h-8 sm:w-10 sm:h-10 text-yellow-400" />
                </div>
                <h3 className="text-lg sm:text-xl font-black mb-2 text-yellow-400">
                  {benefit.title}
                </h3>
                <p className="text-gray-400 text-sm sm:text-base">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROVA SOCIAL */}
      <section className="py-16 sm:py-24 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 sm:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4">
              <span className="text-yellow-400">O QUE DIZEM</span>{" "}
              <span className="text-red-600">NOSSOS CLIENTES</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                name: "Maria Silva",
                comment: "Melhor frango da cidade, muito crocante!",
                rating: 5
              },
              {
                name: "João Santos",
                comment: "Chegou rápido e veio muito quente.",
                rating: 5
              },
              {
                name: "Ana Costa",
                comment: "Viciante, pedi uma vez e virei cliente.",
                rating: 5
              }
            ].map((review, idx) => (
              <motion.div
                key={idx}
                className="bg-neutral-800 p-6 sm:p-8 rounded-2xl border border-neutral-700"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 sm:w-6 sm:h-6 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-300 mb-4 text-base sm:text-lg italic">
                  "{review.comment}"
                </p>
                <p className="text-yellow-400 font-bold text-sm sm:text-base">
                  - {review.name}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FUNCIONAMENTO */}
      <section className="py-16 sm:py-24 bg-neutral-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-red-600 to-red-800 p-8 sm:p-12 rounded-3xl text-center shadow-2xl"
          >
            <Clock className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-6 text-yellow-400" />
            <h2 className="text-3xl sm:text-4xl font-black mb-4">
              HORÁRIO DE FUNCIONAMENTO
            </h2>
            <p className="text-xl sm:text-2xl mb-2">Terça a Domingo</p>
            <p className="text-4xl sm:text-5xl font-black text-yellow-400">18h às 23h</p>
          </motion.div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="relative py-20 sm:py-32 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${img4})`,
          }}
        />
        <div className="absolute inset-0 bg-red-600/90" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black mb-6">
              BATEU A FOME? <br />
              <span className="text-yellow-400">PEÇA AGORA 🔥</span>
            </h2>
            <p className="text-lg sm:text-xl md:text-2xl mb-8 sm:mb-12 text-white/90">
              Clique no botão abaixo e faça seu pedido no WhatsApp.
            </p>
            <motion.a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-4 bg-green-600 hover:bg-green-700 text-white px-10 sm:px-16 py-5 sm:py-6 rounded-full text-xl sm:text-2xl font-black shadow-2xl shadow-green-600/50 transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              animate={{
                scale: [1, 1.08, 1],
              }}
              transition={{
                repeat: Infinity,
                duration: 2,
                ease: "easeInOut"
              }}
            >
              <Phone className="w-7 h-7 sm:w-8 sm:h-8" />
              QUERO PEDIR AGORA
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* RODAPÉ */}
      <footer className="bg-neutral-950 py-12 sm:py-16 border-t border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12 mb-8">
            <div className="text-center md:text-left">
              <h3 className="text-2xl sm:text-3xl font-black mb-4">
                <span className="text-red-600">FRANGO</span>{" "}
                <span className="text-yellow-400">E FRITAS</span>
              </h3>
              <p className="text-gray-400 text-sm sm:text-base">
                O frango mais crocante da cidade!
              </p>
            </div>

            <div className="text-center">
              <h4 className="font-bold mb-4 text-yellow-400 text-lg sm:text-xl">HORÁRIO</h4>
              <p className="text-gray-400 text-sm sm:text-base">Terça a Domingo</p>
              <p className="text-white font-bold text-base sm:text-lg">18h às 23h</p>
            </div>

            <div className="text-center md:text-right">
              <h4 className="font-bold mb-4 text-yellow-400 text-lg sm:text-xl">REDES SOCIAIS</h4>
              <div className="flex gap-4 justify-center md:justify-end">
                <a
                  href="#"
                  className="w-10 h-10 sm:w-12 sm:h-12 bg-neutral-800 hover:bg-red-600 rounded-full flex items-center justify-center transition-all"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5 sm:w-6 sm:h-6" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 sm:w-12 sm:h-12 bg-neutral-800 hover:bg-red-600 rounded-full flex items-center justify-center transition-all"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5 sm:w-6 sm:h-6" />
                </a>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 sm:w-12 sm:h-12 bg-neutral-800 hover:bg-green-600 rounded-full flex items-center justify-center transition-all"
                  aria-label="WhatsApp"
                >
                  <Phone className="w-5 h-5 sm:w-6 sm:h-6" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-neutral-800 pt-8 text-center">
            <p className="text-gray-500 text-sm sm:text-base">
              © 2026 Frango e Fritas. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}