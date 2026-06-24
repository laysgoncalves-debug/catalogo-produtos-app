import { StatusBar } from "expo-status-bar";
import { useMemo, useState } from "react";
import {
  Alert,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View
} from "react-native";

const initialProducts = [
  {
    id: "1",
    name: "Cafeteira Eletrica",
    description: "Cafeteira compacta para preparo rapido de cafe em casa ou no escritorio.",
    category: "Eletrodomesticos",
    price: "189.90",
    image:
      "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "2",
    name: "Fone Bluetooth",
    description: "Fone sem fio com estojo carregador e boa autonomia de bateria.",
    category: "Eletronicos",
    price: "129.90",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "3",
    name: "Mochila Executiva",
    description: "Mochila resistente com compartimento para notebook e acessorios.",
    category: "Acessorios",
    price: "219.00",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80"
  }
];

const emptyProduct = {
  name: "",
  description: "",
  category: "",
  price: "",
  image: ""
};

export default function App() {
  const [screen, setScreen] = useState("login");
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");
  const [products, setProducts] = useState(initialProducts);
  const [form, setForm] = useState(emptyProduct);

  const totalValue = useMemo(() => {
    return products.reduce((sum, product) => sum + Number(product.price || 0), 0);
  }, [products]);

  function handleLogin() {
    if (!user.trim() || !password.trim()) {
      Alert.alert("Campos obrigatorios", "Informe usuario e senha para continuar.");
      return;
    }

    setScreen("products");
  }

  function updateForm(field, value) {
    setForm((currentForm) => ({ ...currentForm, [field]: value }));
  }

  function handleSaveProduct() {
    if (!form.name.trim() || !form.description.trim() || !form.category.trim() || !form.price.trim()) {
      Alert.alert("Cadastro incompleto", "Preencha nome, descricao, valor e categoria.");
      return;
    }

    const numericPrice = Number(String(form.price).replace(",", "."));

    if (Number.isNaN(numericPrice) || numericPrice <= 0) {
      Alert.alert("Valor invalido", "Informe um valor numerico maior que zero.");
      return;
    }

    const newProduct = {
      id: String(Date.now()),
      name: form.name.trim(),
      description: form.description.trim(),
      category: form.category.trim(),
      price: numericPrice.toFixed(2),
      image:
        form.image.trim() ||
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80"
    };

    setProducts((currentProducts) => [newProduct, ...currentProducts]);
    setForm(emptyProduct);
    setScreen("products");
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      {screen === "login" && (
        <KeyboardAvoidingView
          style={styles.keyboardContainer}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <View style={styles.loginCard}>
            <Text style={styles.kicker}>App Mobile</Text>
            <Text style={styles.title}>Catalogo de Produtos</Text>
            <Text style={styles.subtitle}>
              Entre para consultar os itens disponiveis e registrar novos produtos.
            </Text>

            <Text style={styles.label}>Usuario</Text>
            <TextInput
              value={user}
              onChangeText={setUser}
              placeholder="Digite seu usuario"
              placeholderTextColor="#94a3b8"
              autoCapitalize="none"
              style={styles.input}
            />

            <Text style={styles.label}>Senha</Text>
            <TextInput
              value={password}
              onChangeText={setPassword}
              placeholder="Digite sua senha"
              placeholderTextColor="#94a3b8"
              secureTextEntry
              style={styles.input}
            />

            <Pressable style={styles.primaryButton} onPress={handleLogin}>
              <Text style={styles.primaryButtonText}>Entrar</Text>
            </Pressable>
          </View>
        </KeyboardAvoidingView>
      )}

      {screen === "products" && (
        <View style={styles.screen}>
          <View style={styles.header}>
            <View>
              <Text style={styles.kicker}>Itens disponiveis</Text>
              <Text style={styles.headerTitle}>{products.length} produtos</Text>
            </View>
            <Pressable style={styles.smallButton} onPress={() => setScreen("login")}>
              <Text style={styles.smallButtonText}>Sair</Text>
            </Pressable>
          </View>

          <View style={styles.summaryBox}>
            <Text style={styles.summaryLabel}>Total estimado do catalogo</Text>
            <Text style={styles.summaryValue}>{formatCurrency(totalValue)}</Text>
          </View>

          <FlatList
            data={products}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => <ProductCard product={item} />}
          />

          <Pressable style={styles.floatingButton} onPress={() => setScreen("register")}>
            <Text style={styles.floatingButtonText}>Cadastrar novo produto</Text>
          </Pressable>
        </View>
      )}

      {screen === "register" && (
        <KeyboardAvoidingView
          style={styles.screen}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <View style={styles.header}>
            <View>
              <Text style={styles.kicker}>Novo cadastro</Text>
              <Text style={styles.headerTitle}>Cadastrar produto</Text>
            </View>
            <Pressable style={styles.smallButton} onPress={() => setScreen("products")}>
              <Text style={styles.smallButtonText}>Voltar</Text>
            </Pressable>
          </View>

          <ScrollView contentContainerStyle={styles.formContent} showsVerticalScrollIndicator={false}>
            <Text style={styles.label}>Nome</Text>
            <TextInput
              value={form.name}
              onChangeText={(value) => updateForm("name", value)}
              placeholder="Ex.: Mesa para escritorio"
              placeholderTextColor="#94a3b8"
              style={styles.input}
            />

            <Text style={styles.label}>Descricao</Text>
            <TextInput
              value={form.description}
              onChangeText={(value) => updateForm("description", value)}
              placeholder="Descreva o produto"
              placeholderTextColor="#94a3b8"
              multiline
              style={[styles.input, styles.textArea]}
            />

            <Text style={styles.label}>Valor</Text>
            <TextInput
              value={form.price}
              onChangeText={(value) => updateForm("price", value)}
              placeholder="Ex.: 199.90"
              placeholderTextColor="#94a3b8"
              keyboardType="decimal-pad"
              style={styles.input}
            />

            <Text style={styles.label}>Categoria</Text>
            <TextInput
              value={form.category}
              onChangeText={(value) => updateForm("category", value)}
              placeholder="Ex.: Informatica"
              placeholderTextColor="#94a3b8"
              style={styles.input}
            />

            <Text style={styles.label}>Imagem</Text>
            <TextInput
              value={form.image}
              onChangeText={(value) => updateForm("image", value)}
              placeholder="Cole um link de imagem (opcional)"
              placeholderTextColor="#94a3b8"
              autoCapitalize="none"
              style={styles.input}
            />

            <Pressable style={styles.primaryButton} onPress={handleSaveProduct}>
              <Text style={styles.primaryButtonText}>Salvar produto</Text>
            </Pressable>
          </ScrollView>
        </KeyboardAvoidingView>
      )}
    </SafeAreaView>
  );
}

function ProductCard({ product }) {
  return (
    <View style={styles.productCard}>
      <Image source={{ uri: product.image }} style={styles.productImage} />
      <View style={styles.productInfo}>
        <View style={styles.categoryPill}>
          <Text style={styles.categoryText}>{product.category}</Text>
        </View>
        <Text style={styles.productName}>{product.name}</Text>
        <Text style={styles.productDescription}>{product.description}</Text>
        <Text style={styles.productPrice}>{formatCurrency(Number(product.price))}</Text>
      </View>
    </View>
  );
}

function formatCurrency(value) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#0f172a"
  },
  keyboardContainer: {
    flex: 1,
    justifyContent: "center",
    padding: 20
  },
  loginCard: {
    backgroundColor: "#ffffff",
    borderRadius: 8,
    padding: 22,
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 18,
    elevation: 8
  },
  screen: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 18
  },
  header: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14
  },
  kicker: {
    color: "#38bdf8",
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 0.4,
    textTransform: "uppercase"
  },
  title: {
    color: "#0f172a",
    fontSize: 30,
    fontWeight: "800",
    marginTop: 8
  },
  subtitle: {
    color: "#475569",
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 22,
    marginTop: 8
  },
  headerTitle: {
    color: "#ffffff",
    fontSize: 25,
    fontWeight: "800",
    marginTop: 2
  },
  label: {
    color: "#334155",
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 7,
    marginTop: 12
  },
  input: {
    backgroundColor: "#f8fafc",
    borderColor: "#cbd5e1",
    borderRadius: 8,
    borderWidth: 1,
    color: "#0f172a",
    fontSize: 16,
    minHeight: 50,
    paddingHorizontal: 14
  },
  textArea: {
    minHeight: 92,
    paddingTop: 13,
    textAlignVertical: "top"
  },
  primaryButton: {
    alignItems: "center",
    backgroundColor: "#0284c7",
    borderRadius: 8,
    marginTop: 22,
    paddingVertical: 15
  },
  primaryButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "800"
  },
  smallButton: {
    backgroundColor: "#e0f2fe",
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 9
  },
  smallButtonText: {
    color: "#075985",
    fontSize: 14,
    fontWeight: "800"
  },
  summaryBox: {
    backgroundColor: "#ffffff",
    borderRadius: 8,
    marginBottom: 12,
    padding: 16
  },
  summaryLabel: {
    color: "#64748b",
    fontSize: 13,
    fontWeight: "700"
  },
  summaryValue: {
    color: "#0f172a",
    fontSize: 26,
    fontWeight: "900",
    marginTop: 3
  },
  listContent: {
    gap: 12,
    paddingBottom: 92
  },
  productCard: {
    backgroundColor: "#ffffff",
    borderRadius: 8,
    overflow: "hidden"
  },
  productImage: {
    backgroundColor: "#e2e8f0",
    height: 150,
    width: "100%"
  },
  productInfo: {
    padding: 14
  },
  categoryPill: {
    alignSelf: "flex-start",
    backgroundColor: "#e0f2fe",
    borderRadius: 999,
    marginBottom: 8,
    paddingHorizontal: 10,
    paddingVertical: 5
  },
  categoryText: {
    color: "#0369a1",
    fontSize: 12,
    fontWeight: "800"
  },
  productName: {
    color: "#0f172a",
    fontSize: 18,
    fontWeight: "800"
  },
  productDescription: {
    color: "#475569",
    fontSize: 14,
    lineHeight: 20,
    marginTop: 5
  },
  productPrice: {
    color: "#16a34a",
    fontSize: 18,
    fontWeight: "900",
    marginTop: 10
  },
  floatingButton: {
    alignItems: "center",
    backgroundColor: "#0284c7",
    borderRadius: 8,
    bottom: 20,
    left: 16,
    paddingVertical: 15,
    position: "absolute",
    right: 16
  },
  floatingButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "900"
  },
  formContent: {
    backgroundColor: "#ffffff",
    borderRadius: 8,
    padding: 16,
    paddingBottom: 30
  }
});
