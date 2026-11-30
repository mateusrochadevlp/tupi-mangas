import { useCallback, useState } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useFocusEffect, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { api } from '../../lib/api';
import { useAuth } from '../../lib/auth';
import { cores } from '../../lib/cores';
import { rotuloStatus, type Favorito } from '../../lib/favoritos';
import { useCarregar } from '../../hooks/useCarregar';
import Topo from '../../components/Topo';
import Carregando from '../../components/Carregando';
import Capa from '../../components/Capa';
import Erro from '../../components/Erro';
import EditarFavorito from '../../components/EditarFavorito';

export default function Favoritos() {
  const { token } = useAuth();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [editando, setEditando] = useState<Favorito | null>(null);
  const { dados, setDados, carregando, erro, recarregar, atualizar } = useCarregar<Favorito[]>(
    '/favoritos',
    { token, automatico: false }
  );

  // recarrega toda vez que a aba é aberta, para refletir o que foi favoritado
  useFocusEffect(
    useCallback(() => {
      atualizar();
    }, [atualizar])
  );

  function confirmarRemocao(f: Favorito) {
    Alert.alert('Remover favorito', `Remover “${f.title}” dos favoritos?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Remover', style: 'destructive', onPress: () => remover(f) },
    ]);
  }

  async function remover(f: Favorito) {
    try {
      await api(`/favoritos/${f.mangaId}`, { method: 'DELETE' }, token);
      setDados((atual) => atual?.filter((x) => x.mangaId !== f.mangaId) ?? null);
    } catch (e: any) {
      Alert.alert('Erro', e.message);
    }
  }

  // troca o item editado na lista, sem precisar recarregar
  function aoSalvar(atualizado: Favorito) {
    setDados((atual) => atual?.map((f) => (f.id === atualizado.id ? atualizado : f)) ?? null);
    setEditando(null);
  }

  return (
    <View style={[s.tela, { paddingTop: insets.top + 8 }]}>
      <Topo titulo="Meus favoritos" />

      {carregando ? (
        <Carregando style={{ marginTop: 40 }} />
      ) : erro ? (
        <Erro mensagem={erro} aoTentar={recarregar} style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={dados ?? []}
          keyExtractor={(f) => String(f.id)}
          contentContainerStyle={{ paddingBottom: 16 }}
          ListEmptyComponent={<Text style={s.vazio}>Você ainda não tem favoritos.</Text>}
          renderItem={({ item }) => (
            <Pressable
              style={s.linha}
              onPress={() =>
                router.push({ pathname: '/manga/[id]', params: { id: item.mangaId } })
              }
            >
              <Capa uri={item.coverUrl} largura={56} raio={6} />

              <View style={s.info}>
                <Text style={s.nome} numberOfLines={2}>{item.title}</Text>
                <View style={s.meta}>
                  <View style={s.chip}>
                    <Text style={s.chipTexto}>{rotuloStatus(item.status)}</Text>
                  </View>
                  <Text style={s.metaTexto}>{item.rating ? `Nota ${item.rating}` : 'Sem nota'}</Text>
                </View>
                {item.lastChapter ? (
                  <Text style={s.metaTexto} numberOfLines={1}>Parou em {item.lastChapter}</Text>
                ) : null}
              </View>

              <View style={s.acoes}>
                <Pressable onPress={() => setEditando(item)} hitSlop={8}>
                  <Text style={s.editar}>Editar</Text>
                </Pressable>
                <Pressable onPress={() => confirmarRemocao(item)} hitSlop={8}>
                  <Text style={s.remover}>Remover</Text>
                </Pressable>
              </View>
            </Pressable>
          )}
        />
      )}

      {editando ? (
        <EditarFavorito
          key={editando.id}
          favorito={editando}
          aoFechar={() => setEditando(null)}
          aoSalvar={aoSalvar}
        />
      ) : null}
    </View>
  );
}

const s = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.fundo, paddingHorizontal: 16 },
  vazio: { textAlign: 'center', color: cores.textoSuave, marginTop: 40 },
  linha: {
    flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10,
    borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: cores.borda,
  },
  info: { flex: 1, gap: 4 },
  nome: { fontSize: 15, fontWeight: '600', color: cores.texto },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  chip: { backgroundColor: cores.chip, borderRadius: 12, paddingHorizontal: 8, paddingVertical: 2 },
  chipTexto: { color: cores.destaque, fontSize: 12, fontWeight: '600' },
  metaTexto: { color: cores.textoSuave, fontSize: 12 },
  acoes: { alignItems: 'flex-end', gap: 10 },
  editar: { color: cores.destaque, fontWeight: '600', fontSize: 14 },
  remover: { color: cores.erro, fontWeight: '600', fontSize: 14 },
});