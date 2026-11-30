import { useState } from 'react';
import {
  Alert, KeyboardAvoidingView, Modal, Pressable, ScrollView,
  StyleSheet, Text, View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { api } from '../lib/api';
import { useAuth } from '../lib/auth';
import { cores } from '../lib/cores';
import { STATUS, type Favorito, type StatusLeitura } from '../lib/favoritos';
import Botao from './Botao';
import Campo from './Campo';

const NOTAS_LINHA_1 = [1, 2, 3, 4, 5];
const NOTAS_LINHA_2 = [6, 7, 8, 9, 10];

type Props = {
  favorito: Favorito;
  aoFechar: () => void;
  aoSalvar: (atualizado: Favorito) => void;
};

function Opcao({ titulo, ativo, onPress }: { titulo: string; ativo: boolean; onPress: () => void }) {
  return (
    <Pressable style={[s.opcao, ativo && s.opcaoAtiva]} onPress={onPress}>
      <Text style={[s.opcaoTexto, ativo && s.opcaoTextoAtivo]}>{titulo}</Text>
    </Pressable>
  );
}

export default function EditarFavorito({ favorito, aoFechar, aoSalvar }: Props) {
  const { token } = useAuth();
  const insets = useSafeAreaInsets();
  const [status, setStatus] = useState<StatusLeitura>(favorito.status);
  const [nota, setNota] = useState<number | null>(favorito.rating);
  const [capitulo, setCapitulo] = useState(favorito.lastChapter ?? '');
  const [salvando, setSalvando] = useState(false);

  // tocar na nota que já está escolhida tira a nota
  function escolherNota(n: number) {
    setNota((atual) => (atual === n ? null : n));
  }

  async function salvar() {
    setSalvando(true);
    try {
      const atualizado = await api<Favorito>(
        `/favoritos/${favorito.mangaId}`,
        {
          method: 'PATCH',
          body: JSON.stringify({ status, nota, ultimoCapitulo: capitulo.trim() || null }),
        },
        token
      );
      aoSalvar(atualizado);
    } catch (e: any) {
      Alert.alert('Erro', e.message);
    } finally {
      setSalvando(false);
    }
  }

  return (
    <Modal transparent animationType="slide" statusBarTranslucent onRequestClose={aoFechar}>
      <KeyboardAvoidingView style={s.fundo} behavior="padding">
        <Pressable style={s.veu} onPress={aoFechar} />

        <View style={s.folha}>
          <View style={s.alca} />
          <ScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ paddingBottom: insets.bottom + 16 }}
          >
            <Text style={s.titulo}>Editar favorito</Text>
            <Text style={s.sub} numberOfLines={1}>{favorito.title}</Text>

            <Text style={s.rotulo}>Status de leitura</Text>
            <View style={s.linha}>
              {STATUS.slice(0, 2).map((o) => (
                <Opcao key={o.valor} titulo={o.rotulo} ativo={status === o.valor} onPress={() => setStatus(o.valor)} />
              ))}
            </View>
            <View style={[s.linha, { marginTop: 6 }]}>
              {STATUS.slice(2).map((o) => (
                <Opcao key={o.valor} titulo={o.rotulo} ativo={status === o.valor} onPress={() => setStatus(o.valor)} />
              ))}
            </View>

            <Text style={s.rotulo}>Nota</Text>
            <View style={s.linha}>
              {NOTAS_LINHA_1.map((n) => (
                <Opcao key={n} titulo={String(n)} ativo={nota === n} onPress={() => escolherNota(n)} />
              ))}
            </View>
            <View style={[s.linha, { marginTop: 6 }]}>
              {NOTAS_LINHA_2.map((n) => (
                <Opcao key={n} titulo={String(n)} ativo={nota === n} onPress={() => escolherNota(n)} />
              ))}
            </View>
            <Text style={s.dica}>
              {nota ? `Nota ${nota}. Toque de novo para tirar.` : 'Sem nota.'}
            </Text>

            <Campo
              rotulo="Último capítulo lido"
              value={capitulo}
              onChangeText={setCapitulo}
              placeholder="Cap. 45"
              maxLength={50}
            />

            <View style={s.botoes}>
              <Botao titulo="Salvar" onPress={salvar} carregando={salvando} style={{ flex: 1 }} />
              <Botao titulo="Cancelar" variante="contorno" onPress={aoFechar} style={{ flex: 1 }} />
            </View>
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const s = StyleSheet.create({
  fundo: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)' },
  veu: { flex: 1 },
  folha: {
    backgroundColor: cores.superficie,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: cores.borda,
    paddingHorizontal: 16,
    paddingTop: 10,
    maxHeight: '90%',
  },
  alca: {
    width: 36, height: 4, borderRadius: 2, backgroundColor: cores.borda,
    alignSelf: 'center', marginBottom: 12,
  },
  titulo: { fontSize: 18, fontWeight: '700', color: cores.texto },
  sub: { fontSize: 13, color: cores.textoSuave, marginTop: 2 },
  rotulo: { fontSize: 14, fontWeight: '600', color: cores.texto, marginTop: 16, marginBottom: 8 },
  linha: { flexDirection: 'row', gap: 6 },
  opcao: {
    flex: 1, paddingVertical: 11, borderRadius: 8, alignItems: 'center',
    borderWidth: 1, borderColor: cores.borda, backgroundColor: cores.fundo,
  },
  opcaoAtiva: { backgroundColor: cores.botao, borderColor: cores.botao },
  opcaoTexto: { color: cores.textoSuave, fontSize: 14 },
  opcaoTextoAtivo: { color: cores.branco, fontWeight: '600' },
  dica: { fontSize: 12, color: cores.textoSuave, marginTop: 8 },
  botoes: { flexDirection: 'row', gap: 12, marginTop: 20 },
});