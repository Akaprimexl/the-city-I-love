import { Image } from "expo-image";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const BAKI_FAKTLARI = [
  {
    nomre: "01",
    basliq: "Paytaxt şəhər",
    tesvir: "Bakı Azərbaycan Respublikasının paytaxtıdır.",
    reng: "#eaf2ed",
  },
  {
    nomre: "02",
    basliq: "Xəzər sahilində",
    tesvir: "Şəhər Xəzər dənizinin qərb sahilində yerləşir.",
    reng: "#e8f0f5",
  },
  {
    nomre: "03",
    basliq: "UNESCO irsi",
    tesvir: "İçərişəhər 2000-ci ildə UNESCO-nun Dünya İrsi Siyahısına daxil edilib.",
    reng: "#f4eee4",
  },
  {
    nomre: "04",
    basliq: "Tarixi abidələr",
    tesvir: "Qız qalası və Şirvanşahlar sarayı İçərişəhərin tanınmış abidələrindəndir.",
    reng: "#f1eaf2",
  },
];

const VIKTORINA = [
  {
    sual: "Bakı hansı dənizin sahilində yerləşir?",
    cavablar: ["Qara dəniz", "Xəzər dənizi", "Aralıq dənizi"],
    duzgunCavab: 1,
  },
  {
    sual: "İçərişəhər hansı beynəlxalq siyahıdadır?",
    cavablar: ["UNESCO Dünya İrsi Siyahısı", "Dünya Okeanları Siyahısı", "Avropa Parkları Siyahısı"],
    duzgunCavab: 0,
  },
  {
    sual: "Bu tarixi abidələrdən hansı İçərişəhərdə yerləşir?",
    cavablar: ["Qız qalası", "Qobustan qayaüstü rəsmləri", "Atəşgah məbədi"],
    duzgunCavab: 0,
  },
];

export default function Home() {
  const [aktivSual, setAktivSual] = useState(0);
  const [secim, setSecim] = useState<number | null>(null);
  const [xal, setXal] = useState(0);

  function cavabiSec(index: number) {
    if (secim !== null) return;
    setSecim(index);
    if (index === VIKTORINA[aktivSual].duzgunCavab) {
      setXal((evvelkiXal) => evvelkiXal + 1);
    }
  }

  function novbetiAddim() {
    if (aktivSual < VIKTORINA.length - 1) {
      setAktivSual((evvelkiSual) => evvelkiSual + 1);
      setSecim(null);
    } else {
      setAktivSual(VIKTORINA.length);
    }
  }

  function yenidenBasla() {
    setAktivSual(0);
    setSecim(null);
    setXal(0);
  }

  return (
    <SafeAreaView style={styles.safe} edges={["top", "left", "right"]}>
      <ScrollView
        contentContainerStyle={styles.mezmun}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.yuxariSira}>
          <Text style={styles.kicikBasliq}>ŞƏHƏR BƏLƏDÇİSİ</Text>
          <Text style={styles.yerEtiketi}>AZƏRBAYCAN</Text>
        </View>

        <Text style={styles.basliq}>Bakı</Text>
        <Text style={styles.altBasliq}>Xəzərin sahilində tarix və müasirlik</Text>

        <View style={styles.sekilQabigi}>
          <Image
            source={{ uri: "https://upload.wikimedia.org/wikipedia/commons/a/a6/Flame_Towers.jpg" }}
            style={styles.sekil}
            contentFit="cover"
            accessibilityLabel="Bakı bulvarı və Alov qüllələri"
            transition={250}
          />
          <View style={styles.sekilEtiketi}>
            <Text style={styles.sekilEtiketiMetni}>Bakı bulvarı</Text>
          </View>
        </View>
        <Text style={styles.fotoQeyd}>Foto: Saidaa444 / Wikimedia Commons · CC BY-SA 4.0</Text>

        <View style={styles.metnBloku}>
          <Text style={styles.metnBasligi}>Şəhər haqqında</Text>
          <Text style={styles.paraqraf}>
            Bakı Xəzər dənizinin sahilində yerləşən, Azərbaycanın paytaxtı və ən böyük şəhəridir.
            Şəhərin görünüşündə qədim küçələr, müasir binalar və dəniz mənzərəsi bir araya gəlir.
          </Text>
          <Text style={styles.paraqraf}>
            İçərişəhərin daş döşənmiş küçələrində gəzərkən Qız qalası və Şirvanşahlar sarayı kimi
            tarixi abidələrlə tanış olmaq olar. Şəhərin müasir simvolu olan <Text style={styles.qalin}>Alov qüllələri</Text>
            isə Bakı mənzərəsinə fərqli bir görünüş qatır.
          </Text>
        </View>

        <View style={styles.faktBasligiSira}>
          <View>
            <Text style={styles.kicikBasliq}>YADDA QALANLAR</Text>
            <Text style={styles.metnBasligi}>Bakı haqqında 4 fakt</Text>
          </View>
          <Text style={styles.faktSayi}>04</Text>
        </View>

        <View style={styles.faktlar}>
          {BAKI_FAKTLARI.map((fakt) => (
            <View key={fakt.nomre} style={[styles.faktKart, { backgroundColor: fakt.reng }]}>
              <Text style={styles.faktNomresi}>{fakt.nomre}</Text>
              <View style={styles.faktMetni}>
                <Text style={styles.faktBasligi}>{fakt.basliq}</Text>
                <Text style={styles.faktTesviri}>{fakt.tesvir}</Text>
              </View>
              <Text style={styles.faktOxu}>↗</Text>
            </View>
          ))}
        </View>

        <View style={styles.viktorinaKart}>
          <Text style={styles.viktorinaEtiketi}>ÖZÜNÜ YOXLА</Text>
          {aktivSual < VIKTORINA.length ? (
            <>
              <View style={styles.viktorinaBasligiSira}>
                <Text style={styles.viktorinaBasligi}>Mini viktorina</Text>
                <Text style={styles.viktorinaSaygaci}>{aktivSual + 1} / {VIKTORINA.length}</Text>
              </View>
              <View style={styles.irelilemeFon}>
                <View style={[styles.irelilemeDolgu, { width: `${((aktivSual + 1) / VIKTORINA.length) * 100}%` }]} />
              </View>
              <Text style={styles.viktorinaSuali}>{VIKTORINA[aktivSual].sual}</Text>
              <View style={styles.cavablar}>
                {VIKTORINA[aktivSual].cavablar.map((cavab, index) => {
                  const duzgundur = index === VIKTORINA[aktivSual].duzgunCavab;
                  const seckiliSehvdir = secim === index && !duzgundur;
                  const cavabRengi = secim === null
                    ? "#ffffff"
                    : duzgundur
                      ? "#e0f0e5"
                      : seckiliSehvdir
                        ? "#f8e7e4"
                        : "#ffffff";

                  return (
                    <Text
                      key={cavab}
                      onPress={() => cavabiSec(index)}
                      accessibilityRole="button"
                      style={[styles.cavabSecimi, { backgroundColor: cavabRengi }]}
                    >
                      <Text style={styles.cavabHeresfi}>{String.fromCharCode(65 + index)}</Text>
                      {cavab}
                      {secim !== null && duzgundur ? <Text style={styles.cavabIsaresi}>  ✓</Text> : null}
                      {seckiliSehvdir ? <Text style={styles.sehvIsaresi}>  ×</Text> : null}
                    </Text>
                  );
                })}
              </View>
              {secim !== null ? (
                <>
                  <Text style={[styles.cavabReaksiyasi, secim === VIKTORINA[aktivSual].duzgunCavab ? styles.duzgunReaksiya : styles.sehvReaksiya]}>
                    {secim === VIKTORINA[aktivSual].duzgunCavab ? "Düz tapdın!" : "Bu dəfə alınmadı. Düzgün cavab yaşıl rəngdədir."}
                  </Text>
                  <Text onPress={novbetiAddim} accessibilityRole="button" style={styles.novbetiDuyme}>
                    {aktivSual === VIKTORINA.length - 1 ? "Nəticəni gör" : "Növbəti sual  →"}
                  </Text>
                </>
              ) : null}
            </>
          ) : (
            <View style={styles.neticeBloku}>
              <Text style={styles.neticeEmoji}>{xal === VIKTORINA.length ? "🏆" : "✨"}</Text>
              <Text style={styles.neticeBasligi}>Əla iş!</Text>
              <Text style={styles.neticeXali}>{xal} / {VIKTORINA.length} doğru cavab</Text>
              <Text onPress={yenidenBasla} accessibilityRole="button" style={styles.novbetiDuyme}>
                Yenidən oyna  ↻
              </Text>
            </View>
          )}
        </View>

        <View style={styles.reklamKart}>
          <Text style={styles.reklamEtiketi}>REKLAM · BAKI GƏZİNTİSİ</Text>
          <Text style={styles.reklamBasligi}>Şəhəri öz ritminlə kəşf et.</Text>
          <Text style={styles.reklamMetni}>
            İçərişəhərdən bulvara qədər növbəti gəzintin üçün ilham al.
          </Text>
          <Text style={styles.reklamDuyme}>Gəzinti ideyalarına bax  →</Text>
        </View>

        <View style={styles.altQeydBloku}>
          <Text style={styles.altQeyd}>Şəhərin qədim və yeni tərəflərini kəşf et.</Text>
          <Text style={styles.altQeydNokte}>BAKI · AZƏRBAYCAN</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#f7f6f1",
  },
  mezmun: {
    paddingHorizontal: 22,
    paddingTop: 20,
    paddingBottom: 38,
  },
  yuxariSira: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  kicikBasliq: {
    color: "#738078",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.6,
  },
  yerEtiketi: {
    color: "#34564a",
    backgroundColor: "#e5ede7",
    borderRadius: 14,
    overflow: "hidden",
    paddingHorizontal: 11,
    paddingVertical: 7,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.8,
  },
  basliq: {
    color: "#173b32",
    fontSize: 48,
    lineHeight: 56,
    fontWeight: "800",
    letterSpacing: -1.4,
    marginTop: 25,
  },
  altBasliq: {
    color: "#69776f",
    fontSize: 16,
    lineHeight: 23,
    marginTop: 4,
    marginBottom: 20,
  },
  sekilQabigi: {
    height: 230,
    borderRadius: 22,
    overflow: "hidden",
    backgroundColor: "#d8ddd6",
  },
  sekil: {
    width: "100%",
    height: "100%",
  },
  sekilEtiketi: {
    position: "absolute",
    left: 12,
    bottom: 12,
    backgroundColor: "rgba(20, 42, 36, 0.84)",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  sekilEtiketiMetni: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "700",
  },
  fotoQeyd: {
    color: "#89938d",
    fontSize: 10,
    marginTop: 8,
  },
  metnBloku: {
    marginTop: 30,
  },
  metnBasligi: {
    color: "#203f35",
    fontSize: 22,
    fontWeight: "800",
    letterSpacing: -0.4,
    marginBottom: 11,
  },
  paraqraf: {
    color: "#59665f",
    fontSize: 15,
    lineHeight: 24,
    marginBottom: 12,
  },
  qalin: {
    color: "#203f35",
    fontWeight: "800",
  },
  faktBasligiSira: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    marginTop: 24,
    marginBottom: 14,
  },
  faktSayi: {
    color: "#b7c3bb",
    fontSize: 30,
    fontWeight: "800",
    letterSpacing: -1,
  },
  faktlar: {
    gap: 10,
  },
  faktKart: {
    minHeight: 84,
    borderRadius: 17,
    paddingHorizontal: 15,
    paddingVertical: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  faktNomresi: {
    color: "#668073",
    fontSize: 12,
    fontWeight: "800",
    width: 24,
  },
  faktMetni: {
    flex: 1,
  },
  faktBasligi: {
    color: "#234237",
    fontSize: 14,
    fontWeight: "800",
    marginBottom: 3,
  },
  faktTesviri: {
    color: "#607067",
    fontSize: 13,
    lineHeight: 19,
  },
  faktOxu: {
    color: "#71877b",
    fontSize: 17,
    fontWeight: "700",
  },
  viktorinaKart: {
    backgroundColor: "#173d33",
    borderRadius: 23,
    marginTop: 28,
    padding: 20,
  },
  viktorinaEtiketi: {
    color: "#b6cabc",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.7,
  },
  viktorinaBasligiSira: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 8,
  },
  viktorinaBasligi: {
    color: "#fff",
    fontSize: 23,
    fontWeight: "800",
  },
  viktorinaSaygaci: {
    color: "#c2d3c7",
    fontSize: 12,
    fontWeight: "700",
  },
  irelilemeFon: {
    height: 5,
    backgroundColor: "#416458",
    borderRadius: 5,
    overflow: "hidden",
    marginTop: 13,
  },
  irelilemeDolgu: {
    height: "100%",
    backgroundColor: "#d5bd7c",
    borderRadius: 5,
  },
  viktorinaSuali: {
    color: "#f5f6f1",
    fontSize: 16,
    lineHeight: 23,
    fontWeight: "700",
    marginTop: 19,
    marginBottom: 13,
  },
  cavablar: {
    gap: 9,
  },
  cavabSecimi: {
    color: "#29473c",
    borderRadius: 13,
    paddingHorizontal: 12,
    paddingVertical: 13,
    fontSize: 13,
    fontWeight: "600",
    overflow: "hidden",
  },
  cavabHeresfi: {
    color: "#778b7d",
    fontWeight: "800",
  },
  cavabIsaresi: {
    color: "#2c7b4b",
    fontWeight: "900",
  },
  sehvIsaresi: {
    color: "#b3493d",
    fontWeight: "900",
  },
  cavabReaksiyasi: {
    fontSize: 12,
    lineHeight: 18,
    marginTop: 12,
  },
  duzgunReaksiya: {
    color: "#b8e0c2",
  },
  sehvReaksiya: {
    color: "#f1c1b9",
  },
  novbetiDuyme: {
    color: "#173d33",
    backgroundColor: "#e2c982",
    textAlign: "center",
    overflow: "hidden",
    borderRadius: 13,
    paddingHorizontal: 15,
    paddingVertical: 13,
    fontSize: 13,
    fontWeight: "800",
    marginTop: 14,
  },
  neticeBloku: {
    alignItems: "center",
    paddingTop: 18,
  },
  neticeEmoji: {
    fontSize: 34,
    marginBottom: 5,
  },
  neticeBasligi: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "800",
  },
  neticeXali: {
    color: "#cbd8ce",
    fontSize: 14,
    marginTop: 5,
  },
  reklamKart: {
    backgroundColor: "#e8d7b7",
    borderRadius: 20,
    marginTop: 18,
    padding: 18,
  },
  reklamEtiketi: {
    color: "#786346",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.3,
  },
  reklamBasligi: {
    color: "#263f35",
    fontSize: 18,
    fontWeight: "800",
    marginTop: 8,
  },
  reklamMetni: {
    color: "#5b6256",
    fontSize: 13,
    lineHeight: 19,
    marginTop: 5,
  },
  reklamDuyme: {
    color: "#fff",
    backgroundColor: "#294c3d",
    textAlign: "center",
    overflow: "hidden",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 11,
    fontSize: 12,
    fontWeight: "800",
    marginTop: 13,
  },
  altQeydBloku: {
    borderTopColor: "#e3e7e1",
    borderTopWidth: 1,
    marginTop: 26,
    paddingTop: 17,
  },
  altQeyd: {
    color: "#52645a",
    fontSize: 13,
    fontWeight: "600",
  },
  altQeydNokte: {
    color: "#97a29b",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1.4,
    marginTop: 8,
  },
});
