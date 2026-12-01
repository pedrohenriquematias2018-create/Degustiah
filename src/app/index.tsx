import { useState } from "react"; // A memória do app
import { Image, Linking, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import {useFonts} from "expo-font";

type Cookie = { id: number; nome: string; preco: number; foto: any; categoria: string; ajuste?: "cover" | "contain" };
type ItemCarrinho = Cookie & { qtd: number };

const cookies : Cookie[]= [
  { id: 1, nome: "Tradicional", preco: 10, foto: require("../../assets/images/tradicional.jpeg"), categoria: "Classicos" },
  { id: 2, nome: "Red Velvet Ninho", preco: 12, foto: require("../../assets/images/red.jpeg"), categoria: "Recheados" },
  { id: 3, nome: "Nesquik", preco: 12, foto: require("../../assets/images/nesquik.jpeg"), categoria: "Especiais" },
  { id: 4, nome: "MMs", preco: 12, foto: require("../../assets/images/mm.jpeg"), categoria: "Especiais" },
  { id: 5, nome: "Black Ninho", preco: 12, foto: require("../../assets/images/black.jpeg"), categoria: "Recheados" },
  { id: 6, nome: "Doce de Leite", preco: 12, foto: require("../../assets/images/docedeleite.jpeg"), categoria: "Recheados" },
  { id: 7, nome: "Dois Amores", preco: 12, foto: require("../../assets/images/doisamores.jpeg"), categoria: "Especiais" },
  { id: 8, nome: "Matilda", preco: 12, foto: require("../../assets/images/matilda.jpeg"), categoria: "Recheados" },
];
function formatar(valor: number) {
  return `R$ ${valor.toFixed(2).replace(".", ",")}`;
}

function normalizar(texto: string) {
  return texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}//isso aqui é oq iguala letra min e mai e ignora acento nas pesquisas, ajuda pra caramba

const categorias = ["Todos", "Classicos", "Recheados", "Especiais"];
//aqui é a lista de categorias, a da linha 31 é pra dizer quais opções estão selecionadas.
export default function HomeScreen() {
  const [carrinho, setCarrinho] = useState<ItemCarrinho[]>([]);//carrinho começa vazio
  const [pedidoFinalizado, setPedidoFinalizado] = useState(false);//e falso
  const [busca, setBusca] = useState("");//guarda oq o cliente digita
  const [categoria, setCategoria] = useState("Todos")//guarda a categoria selecionada e diz q já começa com "Todos" marcado
  const cookiesFiltrados = cookies.filter((c) =>
  normalizar(c.nome).includes(normalizar(busca)) &&
(categoria === "Todos" || c.categoria === categoria)
);//o filtro aqui
  function adicionar(cookie: Cookie) {
    setPedidoFinalizado(false);//falso
    setCarrinho((atual) => {
      const existe = atual.find((i) => i.id === cookie.id);
      if (existe) {
        return atual.map((i) =>
          i.id === cookie.id ? { ...i, qtd: i.qtd +1} : i);
      }
      return[...atual, {...cookie, qtd: 1}];
    });
  }
    //Até aqui é a função que adiciona o cookie no carrinho, caso ele já exista, ele só aumenta a quantidade.
function remover(id: number) {
  setCarrinho(
    (atual) =>
      atual
        .map((i) => (i.id === id ? { ...i, qtd: i.qtd - 1 } : i))
        .filter((i) => i.qtd > 0)
  );
}
const total = carrinho.reduce((soma, i) => soma + i.preco * i.qtd, 0);

function finalizar() {{/*Aqui é pra finalizar e falar com o vendedor*/}
  const linhas = carrinho.map(
    (i) => `${i.qtd}x ${i.nome} - ${formatar(i.preco * i.qtd)}`
  );
  const texto =
  "Olá, gostaria de fazer o pedido:\n\n" +
  linhas.join("\n") +
  `\n\nTotal: ${formatar(total)}`;

  Linking.openURL(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`);{/*meu zap.*/}

  setCarrinho([]);
  setPedidoFinalizado(true);
}
const [fontesCarregadas] = useFonts({
  Against: require("../../assets/fonts/against.ttf"),
})
if (!fontesCarregadas) {
  return null;
}
return(
  <View className="flex-1">
    <Image
      source={require("../../assets/images/fundo.jpeg")}
      style={{ position: "absolute", width: "100%", height: "100%" }}
      resizeMode="cover"
     />
    <ScrollView className="flex-1" contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 20}}>
      <View style={{ width: "100%", maxWidth: 600 }}>
      <View className="mt-2 mb-1 -mx-2">
        <View className="flex-row items-center">
          <Image
            source={require("../../assets/images/mascote1.png")}
            style={{ width: 90, height: 90 }}
            resizeMode="contain"
          />
          <View className="flex-1">
            <Image
              source={require("../../assets/images/titulo2.png")}
              style={{ width: 220, height:70}}
              resizeMode="contain"
            />
          </View>
        </View>
      </View>
<Text className="text-xs text-bordo mt-0 text-center px-6 mb-4">
    Seu próximo cookie favorito está a poucos cliques! Escolha os sabores e finalize o pedido. Você será direcionado ao WhatsApp para concluir sua compra com a gente!
  </Text>
</View>

    <Text style={{ fontFamily: "Against" }} className="text-2xl mb-4 text-bordo">
      Sabores:
    </Text>
      {/*<Text>Itens no carrinho: {carrinho.length}</Text>*/}
    <TextInput
    value={busca}
    onChangeText={setBusca}
    placeholder="Buscar sabor..."
    placeholderTextColor="white"
    className="bg-marrom rounded-xl px-4 py-3 mb-4"
  />{/*Essa parte desenha a barra de pesquisa na tela */}

      <View className="flex-row flex-wrap mb-4">
      {categorias.map((c) => (
      <TouchableOpacity
        key={c}
        onPress={() => setCategoria(c)}
        className={`px-4 py-2 rounded-full mr-2 mb-2 border ${categoria === c ? "bg-amarelo": "bg-marrom"//aqui faz os botões de categoria e muda a cor se estiver selecionado
        }`}
      >
        <Text className={categoria === c ? "text-bordo font-bold" : "text-white font-bold"}>{/*Aqui eu altero a fontedos botões de categoria*/}
          {c}
        </Text>
      </TouchableOpacity>
      ))}

      </View>
      <View className="flex-row flex-wrap justify-between pb-10">
        {cookiesFiltrados.map((item) => (
          <TouchableOpacity
            key={item.id}
            onPress={() => adicionar(item)}//"Ao tocar, ative a função adicionar"
            className="w-[48%] bg-marrom p-3 rounded-2xl items-center mb-4"
            
          >
            <Image
              source={item.foto}
              style={{ width: "100%", height: 200, borderRadius: 12, marginBottom: 12
               }}
              resizeMode={item.ajuste ?? "cover"}
/>{/*era melhor mudar a foto  original, mas mexi aqui direto, é ruim pq deixa a foto pesada*/}
            <Text className="font-bold text-center text-white">{item.nome}</Text>
            <Text className="text-white mt-1">{formatar(item.preco)}</Text>
          </TouchableOpacity>
        ))}
      </View>
      {cookiesFiltrados.length === 0 && (
  <Text className="text-bordo mb-4">Nenhum sabor encontrado.</Text>
)}
{/*Daqui*/}
      <Text style={{ fontFamily: "Against" }} className="text-2xl text-bordo mb-4">Carrinho:</Text>{/*Nada de claudia aqui não, tô umas 4 horas aqui.*/}

         {carrinho.length === 0 ? (
            pedidoFinalizado? (
               <View className="bg-bordo rounded-2xl p-5">
      <Text className="text-amarelo text-2xl font-bold">
        Pedido realizado!
      </Text>
      <Text className="text-amarelo mt-1 text-xl">
        Obrigado pela preferência.
      </Text>
    </View>
  ) : (
          <Text className="text-bordo font-bold text-xl">Seu carrinho está vazio.</Text>
  )
        ) : (
          <View>
            {carrinho.map((item) => (
              <View
                key={item.id}
                className="flex-row items-center justify-between bg-marrom rounded-2xl p-4 mb-3"
              >
                <View className="flex-1">
                  <Text className="font-bold text-white">{item.nome}</Text>
                  <Text className="text-white text-branco">
                    {formatar(item.preco * item.qtd)} {/*calcula o preço total*/}
                  </Text>
                </View>

                <View className="flex-row items-center">
                  <TouchableOpacity
                    onPress={() => remover(item.id)}
                    className="bg-amarelo w-9 h-9 rounded-full items-center justify-center"
                  >
                    <Text className=" text-xl font-bold">-</Text>
                  </TouchableOpacity>

                  <Text className="mx-3 font-bold">{item.qtd}</Text>

                  <TouchableOpacity
                    onPress={() => adicionar(item)}
                    className="bg-amarelo w-9 h-9 rounded-full items-center justify-center"
                  >
                    <Text className="text-primary text-xl font-bold">+</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}

            <View className="bg-bordo rounded-2xl p-4 mt-2 flex-row items-center">
              <View className="flex-1">
              <Text className="text-amarelo text-base">Total</Text>
              <Text className="text-amarelo text-3xl font-bold">
                {formatar(total)}
              </Text>

              <TouchableOpacity
                onPress={finalizar}
                className="bg-amarelo py-2 rounded-xl mt-3 items-center"
>
                <Text className="text-bordo font-bold">Finalizar pedido</Text>
              </TouchableOpacity>
            </View>
            
            <Image
              source={require("../../assets/images/mascote2.png")}
              style={{ width: 90, height: 90, marginLeft: 12 }}
              resizeMode="contain"
            />
            </View>
            <TouchableOpacity
              onPress={() => setCarrinho([])}//Ao tocar vai zerar a lista carrinho
              className = "py-2 mt-3 items-center">
              <Text className="text-bordo font-bold">Limpar carrinho</Text>
            </TouchableOpacity>
          </View>
        )}

      <View className="h-12" />
{/*Até aqui é a parte que mostra o carrinho, caso ele esteja vazio, ele mostra uma mensagem, caso contrário, ele mostra os itens do carrinhoe finalizar pedido*/}
    </ScrollView>
      </View>
  );
}
const WHATSAPP = "5583988001810";