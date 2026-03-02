import React, { useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Platform,
  useWindowDimensions,
  Pressable,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { StatusBar } from "expo-status-bar";
import Colors from "@/constants/colors";

type GemType = "heart" | "diamond" | "triangle" | "star" | "orb";
const GEM_TYPES: GemType[] = ["heart", "diamond", "triangle", "star", "orb"];

const GEM_SYMBOLS: Record<GemType, string> = {
  heart: "♥",
  diamond: "◆",
  triangle: "▲",
  star: "★",
  orb: "●",
};

function GemTile({ type, size }: { type: GemType; size: number }) {
  const gem = Colors.gem[type];
  const innerSize = size - 4;

  return (
    <View
      style={[
        styles.gemOuter,
        {
          width: size,
          height: size,
          shadowColor: gem.glow,
        },
      ]}
    >
      <LinearGradient
        colors={[gem.highlight, gem.primary, gem.primary, "#000"]}
        locations={[0, 0.25, 0.75, 1]}
        start={{ x: 0.15, y: 0 }}
        end={{ x: 0.85, y: 1 }}
        style={[
          styles.gemInner,
          { width: innerSize, height: innerSize, borderRadius: innerSize * 0.22 },
        ]}
      >
        <View
          style={[
            styles.gemHighlight,
            {
              width: innerSize * 0.55,
              height: innerSize * 0.28,
              borderRadius: innerSize * 0.14,
              top: innerSize * 0.08,
              left: innerSize * 0.12,
            },
          ]}
        />
        <Text style={[styles.gemSymbol, { fontSize: innerSize * 0.42, color: gem.highlight }]}>
          {GEM_SYMBOLS[type]}
        </Text>
      </LinearGradient>
    </View>
  );
}

function GemGrid({ gridSize }: { gridSize: number }) {
  const tileSize = Math.floor((gridSize - 4) / 8);

  const grid = useMemo(() => {
    const board: GemType[][] = [];
    for (let r = 0; r < 8; r++) {
      const row: GemType[] = [];
      for (let c = 0; c < 8; c++) {
        row.push(GEM_TYPES[Math.floor(Math.random() * GEM_TYPES.length)]);
      }
      board.push(row);
    }
    return board;
  }, []);

  return (
    <View style={[styles.gridFrame, { width: gridSize, height: gridSize }]}>
      <LinearGradient
        colors={["#1A0A2E", "#0D0520", "#0A1030"]}
        style={styles.gridBg}
      >
        <View style={styles.gridInner}>
          {grid.map((row, r) => (
            <View key={r} style={styles.gridRow}>
              {row.map((gem, c) => (
                <GemTile key={`${r}-${c}`} type={gem} size={tileSize} />
              ))}
            </View>
          ))}
        </View>
      </LinearGradient>

      <View style={[styles.gridCorner, styles.cornerTL]} />
      <View style={[styles.gridCorner, styles.cornerTR]} />
      <View style={[styles.gridCorner, styles.cornerBL]} />
      <View style={[styles.gridCorner, styles.cornerBR]} />
    </View>
  );
}

function HeroPanel({ height }: { height: number }) {
  return (
    <LinearGradient
      colors={["#1A0A2E", "#2D0D4E", "#1A0A2E", "#0D0520"]}
      locations={[0, 0.3, 0.7, 1]}
      style={[styles.heroPanel, { height }]}
    >
      <View style={styles.heroBorderTop} />
      <View style={styles.heroBorderBottom} />

      <View style={styles.heroPanelInner}>
        <View style={styles.heroOrnamentTop}>
          <View style={styles.heroOrnamentLine} />
          <View style={styles.heroOrnamentDiamond} />
          <View style={styles.heroOrnamentLine} />
        </View>

        <View style={styles.heroSpaceFiller} />

        <View style={styles.summoningArea}>
          <View style={styles.summoningOuter}>
            <LinearGradient
              colors={["rgba(106,27,154,0.0)", "rgba(74,26,122,0.15)", "rgba(106,27,154,0.3)"]}
              style={styles.summoningGlow}
            />
            <View style={styles.summoningRing1} />
            <View style={styles.summoningRing2} />
            <View style={styles.summoningRing3} />
            <View style={styles.summoningCenter} />
            <View style={[styles.summoningRune, { top: -2, left: "50%", marginLeft: -4 }]} />
            <View style={[styles.summoningRune, { bottom: -2, left: "50%", marginLeft: -4 }]} />
            <View style={[styles.summoningRune, { left: -2, top: "50%", marginTop: -4 }]} />
            <View style={[styles.summoningRune, { right: -2, top: "50%", marginTop: -4 }]} />
          </View>
        </View>
      </View>
    </LinearGradient>
  );
}

function FantasyBar({
  value,
  max,
  label,
  colors: barColors,
  glowColor,
}: {
  value: number;
  max: number;
  label: string;
  colors: readonly [string, string, string];
  glowColor: string;
}) {
  const pct = max > 0 ? value / max : 0;

  return (
    <View style={styles.barContainer}>
      <View style={styles.barLabelRow}>
        <Text style={styles.barLabel}>{label}</Text>
        <Text style={styles.barValue}>
          {value} / {max}
        </Text>
      </View>
      <View style={[styles.barTrack, { shadowColor: glowColor }]}>
        <LinearGradient
          colors={["#0A0818", "#13103A"]}
          style={styles.barTrackBg}
        />
        <View style={[styles.barFill, { width: `${pct * 100}%` }]}>
          <LinearGradient
            colors={barColors}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.barFillGradient}
          />
          <LinearGradient
            colors={["rgba(255,255,255,0.35)", "rgba(255,255,255,0)"]}
            style={styles.barShine}
          />
        </View>
        <Text style={styles.barText}>
          {value} / {max}
        </Text>
      </View>
    </View>
  );
}

function EnemyHpBar({ value, max }: { value: number; max: number }) {
  const pct = max > 0 ? value / max : 0;
  return (
    <View style={[styles.enemyBarTrack, { shadowColor: Colors.red }]}>
      <LinearGradient colors={["#1A0505", "#2A0808"]} style={StyleSheet.absoluteFill} />
      <View style={[styles.enemyBarFill, { width: `${pct * 100}%` }]}>
        <LinearGradient
          colors={[Colors.redLight, Colors.red, Colors.redDark]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
        <LinearGradient
          colors={["rgba(255,255,255,0.4)", "rgba(255,255,255,0)"]}
          style={styles.barShine}
        />
      </View>
      <Text style={styles.enemyBarText}>
        {value} / {max}
      </Text>
    </View>
  );
}

function ActionButton({ label, sub }: { label: string; sub: string }) {
  return (
    <Pressable style={({ pressed }) => [styles.actionBtn, pressed && styles.actionBtnPressed]}>
      <LinearGradient
        colors={["#1A0E00", "#0D0820", "#1A0E00"]}
        style={styles.actionBtnBg}
      >
        <LinearGradient
          colors={[Colors.gold, Colors.goldDark, Colors.gold]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={styles.actionBtnBorder}
        >
          <LinearGradient
            colors={["#1A1030", "#0A0818", "#1A1030"]}
            style={styles.actionBtnInner}
          >
            <LinearGradient
              colors={["rgba(212,175,55,0.15)", "rgba(212,175,55,0)"]}
              style={styles.actionBtnShine}
            />
            <Text style={styles.actionBtnLabel}>{label}</Text>
            <Text style={styles.actionBtnSub}>{sub}</Text>
          </LinearGradient>
        </LinearGradient>
      </LinearGradient>
    </Pressable>
  );
}

export default function GameScreen() {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();

  const isWeb = Platform.OS === "web";
  const topInset = isWeb ? 67 : insets.top;
  const bottomInset = isWeb ? 34 : insets.bottom;

  const horizontalPad = 12;
  const panelGap = 8;
  const heroPanelWidth = 110;
  const gridSize = width - horizontalPad * 2 - panelGap - heroPanelWidth;

  return (
    <LinearGradient
      colors={["#020912", "#060D1F", "#0A0520", "#060D1F"]}
      locations={[0, 0.3, 0.6, 1]}
      style={styles.root}
    >
      <StatusBar style="light" />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={[
          styles.scroll,
          { paddingTop: topInset + 8, paddingBottom: bottomInset + 8 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.enemySection, { marginHorizontal: horizontalPad }]}>
          <LinearGradient
            colors={["rgba(10,5,20,0.95)", "rgba(15,8,30,0.9)", "rgba(10,5,20,0.95)"]}
            style={styles.enemyPanel}
          >
            <LinearGradient
              colors={[Colors.goldDark, Colors.gold, Colors.goldDark]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.enemyPanelTopBorder}
            />

            <View style={styles.enemyHeaderRow}>
              <View style={styles.enemyOrnLeft} />
              <View style={styles.enemyNameBlock}>
                <Text style={styles.enemyName}>Abyssal Knight</Text>
                <Text style={styles.enemyLevel}>Lv.1</Text>
              </View>
              <View style={styles.enemyOrnRight} />
            </View>

            <View style={styles.enemyHpSection}>
              <View style={styles.enemyHpLabelRow}>
                <Text style={styles.enemyHpLabel}>HP</Text>
              </View>
              <View style={styles.enemyHpBarWrapper}>
                <LinearGradient
                  colors={[Colors.goldDark, Colors.gold, Colors.goldDark]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.enemyBarBorderGrad}
                >
                  <EnemyHpBar value={114} max={114} />
                </LinearGradient>
              </View>
            </View>

            <LinearGradient
              colors={[Colors.goldDark, Colors.gold, Colors.goldDark]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.enemyPanelBottomBorder}
            />
          </LinearGradient>
        </View>

        <View
          style={[
            styles.middleSection,
            { marginHorizontal: horizontalPad, gap: panelGap },
          ]}
        >
          <GemGrid gridSize={gridSize} />
          <HeroPanel height={gridSize} />
        </View>

        <View style={[styles.playerSection, { marginHorizontal: horizontalPad }]}>
          <LinearGradient
            colors={["rgba(10,5,20,0.95)", "rgba(15,8,35,0.9)"]}
            style={styles.playerPanel}
          >
            <LinearGradient
              colors={[Colors.goldDark, Colors.gold, Colors.goldDark]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.playerTopBorder}
            />

            <View style={styles.playerHeaderRow}>
              <View style={styles.playerOrnLine} />
              <Text style={styles.playerTitle}>Player Lv.1</Text>
              <View style={styles.playerOrnLine} />
            </View>

            <View style={styles.barsArea}>
              <FantasyBar
                value={0}
                max={50}
                label="SHIELD"
                colors={[Colors.goldLight, Colors.gold, Colors.goldDark]}
                glowColor={Colors.gold}
              />
              <FantasyBar
                value={100}
                max={100}
                label="HP"
                colors={[Colors.greenLight, Colors.green, Colors.greenDark]}
                glowColor={Colors.green}
              />
              <FantasyBar
                value={0}
                max={100}
                label="EXP"
                colors={[Colors.cyanLight, Colors.cyan, "#0A2840"]}
                glowColor={Colors.cyanLight}
              />
            </View>

            <View style={styles.buttonsRow}>
              <ActionButton label="HEAL" sub="0%" />
              <ActionButton label="SKILL" sub="0%" />
            </View>

            <LinearGradient
              colors={[Colors.goldDark, Colors.gold, Colors.goldDark]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.playerBottomBorder}
            />
          </LinearGradient>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Colors.bg,
  },
  scroll: {
    gap: 10,
    paddingHorizontal: 0,
  },

  enemySection: {},
  enemyPanel: {
    borderRadius: 10,
    overflow: "hidden",
    paddingHorizontal: 14,
    paddingBottom: 12,
    borderWidth: 1,
    borderColor: "rgba(140,100,20,0.4)",
  },
  enemyPanelTopBorder: {
    height: 2,
    marginHorizontal: -14,
    marginBottom: 8,
  },
  enemyPanelBottomBorder: {
    height: 2,
    marginHorizontal: -14,
    marginTop: 8,
  },
  enemyHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 6,
  },
  enemyOrnLeft: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.goldDark,
    marginRight: 10,
    opacity: 0.7,
  },
  enemyOrnRight: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.goldDark,
    marginLeft: 10,
    opacity: 0.7,
  },
  enemyNameBlock: {
    alignItems: "center",
  },
  enemyName: {
    fontFamily: "CinzelDecorative_700Bold",
    fontSize: 15,
    color: Colors.textGold,
    letterSpacing: 1.5,
    textShadowColor: "rgba(212,175,55,0.6)",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
  enemyLevel: {
    fontFamily: "ExoTwo_600SemiBold",
    fontSize: 11,
    color: Colors.textDim,
    letterSpacing: 1,
    marginTop: 1,
  },
  enemyHpSection: {
    gap: 4,
  },
  enemyHpLabelRow: {
    flexDirection: "row",
    justifyContent: "center",
  },
  enemyHpLabel: {
    fontFamily: "ExoTwo_700Bold",
    fontSize: 9,
    color: Colors.red,
    letterSpacing: 3,
    opacity: 0.9,
  },
  enemyHpBarWrapper: {},
  enemyBarBorderGrad: {
    borderRadius: 6,
    padding: 1.5,
  },
  enemyBarTrack: {
    height: 26,
    borderRadius: 5,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
    shadowOpacity: 0.8,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 0 },
    elevation: 6,
  },
  enemyBarFill: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    overflow: "hidden",
  },
  enemyBarText: {
    fontFamily: "ExoTwo_700Bold",
    fontSize: 11,
    color: "#fff",
    letterSpacing: 1,
    textShadowColor: "rgba(0,0,0,0.8)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
    zIndex: 2,
  },

  middleSection: {
    flexDirection: "row",
    alignItems: "flex-start",
  },

  gridFrame: {
    borderRadius: 8,
    overflow: "hidden",
    borderWidth: 2,
    borderColor: Colors.goldDark,
    shadowColor: Colors.gold,
    shadowOpacity: 0.6,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 0 },
    elevation: 12,
  },
  gridBg: {
    flex: 1,
  },
  gridInner: {
    flex: 1,
    padding: 2,
  },
  gridRow: {
    flexDirection: "row",
    flex: 1,
  },
  gridCorner: {
    position: "absolute",
    width: 10,
    height: 10,
    borderColor: Colors.gold,
  },
  cornerTL: {
    top: -1,
    left: -1,
    borderTopWidth: 2,
    borderLeftWidth: 2,
  },
  cornerTR: {
    top: -1,
    right: -1,
    borderTopWidth: 2,
    borderRightWidth: 2,
  },
  cornerBL: {
    bottom: -1,
    left: -1,
    borderBottomWidth: 2,
    borderLeftWidth: 2,
  },
  cornerBR: {
    bottom: -1,
    right: -1,
    borderBottomWidth: 2,
    borderRightWidth: 2,
  },

  gemOuter: {
    alignItems: "center",
    justifyContent: "center",
    padding: 2,
    shadowOpacity: 0.9,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 0 },
    elevation: 5,
  },
  gemInner: {
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
  },
  gemHighlight: {
    position: "absolute",
    backgroundColor: "rgba(255,255,255,0.3)",
  },
  gemSymbol: {
    textShadowColor: "rgba(0,0,0,0.5)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },

  heroPanel: {
    flex: 1,
    borderRadius: 8,
    overflow: "hidden",
    borderWidth: 1.5,
    borderColor: "rgba(106,27,154,0.5)",
    shadowColor: "#8E44AD",
    shadowOpacity: 0.5,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 0 },
    elevation: 8,
  },
  heroBorderTop: {
    height: 1.5,
    backgroundColor: Colors.purpleLight,
    opacity: 0.6,
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
  },
  heroBorderBottom: {
    height: 1.5,
    backgroundColor: Colors.purpleLight,
    opacity: 0.6,
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
  },
  heroPanelInner: {
    flex: 1,
    alignItems: "center",
    paddingTop: 10,
    paddingBottom: 12,
  },
  heroOrnamentTop: {
    flexDirection: "row",
    alignItems: "center",
    width: "80%",
    gap: 4,
  },
  heroOrnamentLine: {
    flex: 1,
    height: 1,
    backgroundColor: "rgba(180,130,220,0.4)",
  },
  heroOrnamentDiamond: {
    width: 6,
    height: 6,
    backgroundColor: Colors.purpleLight,
    transform: [{ rotate: "45deg" }],
    opacity: 0.8,
  },
  heroSpaceFiller: {
    flex: 1,
  },
  summoningArea: {
    alignItems: "center",
  },
  summoningOuter: {
    width: 72,
    height: 72,
    alignItems: "center",
    justifyContent: "center",
  },
  summoningGlow: {
    position: "absolute",
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  summoningRing1: {
    position: "absolute",
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 1.5,
    borderColor: "rgba(180,100,220,0.7)",
    shadowColor: "#8E44AD",
    shadowOpacity: 0.9,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 0 },
  },
  summoningRing2: {
    position: "absolute",
    width: 55,
    height: 55,
    borderRadius: 27.5,
    borderWidth: 1,
    borderColor: "rgba(150,70,200,0.5)",
    borderStyle: "dashed",
  },
  summoningRing3: {
    position: "absolute",
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    borderColor: "rgba(120,50,180,0.4)",
  },
  summoningCenter: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: "rgba(130,60,180,0.3)",
    borderWidth: 1,
    borderColor: "rgba(200,140,255,0.5)",
  },
  summoningRune: {
    position: "absolute",
    width: 8,
    height: 8,
    backgroundColor: "rgba(180,100,255,0.6)",
    borderRadius: 2,
    transform: [{ rotate: "45deg" }],
  },

  playerSection: {},
  playerPanel: {
    borderRadius: 10,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(140,100,20,0.4)",
    paddingHorizontal: 14,
    paddingBottom: 14,
  },
  playerTopBorder: {
    height: 2,
    marginHorizontal: -14,
    marginBottom: 10,
  },
  playerBottomBorder: {
    height: 2,
    marginHorizontal: -14,
    marginTop: 10,
  },
  playerHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
    gap: 8,
  },
  playerOrnLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.goldDark,
    opacity: 0.7,
  },
  playerTitle: {
    fontFamily: "CinzelDecorative_400Regular",
    fontSize: 11,
    color: Colors.textGold,
    letterSpacing: 2,
    textShadowColor: "rgba(212,175,55,0.5)",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 6,
  },
  barsArea: {
    gap: 8,
    marginBottom: 12,
  },
  barContainer: {
    gap: 3,
  },
  barLabelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 2,
  },
  barLabel: {
    fontFamily: "ExoTwo_700Bold",
    fontSize: 9,
    color: Colors.textDim,
    letterSpacing: 2.5,
  },
  barValue: {
    fontFamily: "ExoTwo_400Regular",
    fontSize: 9,
    color: Colors.textDim,
    opacity: 0.7,
  },
  barTrack: {
    height: 22,
    borderRadius: 5,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(140,100,20,0.5)",
    shadowOpacity: 0.5,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 0 },
    elevation: 4,
  },
  barTrackBg: {
    position: "absolute",
    left: 0,
    top: 0,
    right: 0,
    bottom: 0,
  },
  barFill: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    overflow: "hidden",
  },
  barFillGradient: {
    position: "absolute",
    left: 0,
    top: 0,
    right: 0,
    bottom: 0,
  },
  barShine: {
    position: "absolute",
    left: 0,
    top: 0,
    right: 0,
    height: "50%",
  },
  barText: {
    fontFamily: "ExoTwo_700Bold",
    fontSize: 10,
    color: "rgba(255,255,255,0.8)",
    letterSpacing: 0.8,
    zIndex: 2,
    textShadowColor: "rgba(0,0,0,0.8)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },

  buttonsRow: {
    flexDirection: "row",
    gap: 10,
  },
  actionBtn: {
    flex: 1,
    borderRadius: 8,
    overflow: "hidden",
    shadowColor: Colors.gold,
    shadowOpacity: 0.5,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 0 },
    elevation: 8,
  },
  actionBtnPressed: {
    opacity: 0.75,
    transform: [{ scale: 0.97 }],
  },
  actionBtnBg: {
    borderRadius: 8,
    padding: 1.5,
  },
  actionBtnBorder: {
    borderRadius: 7,
    padding: 1.5,
  },
  actionBtnInner: {
    borderRadius: 6,
    paddingVertical: 12,
    alignItems: "center",
    overflow: "hidden",
  },
  actionBtnShine: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "50%",
  },
  actionBtnLabel: {
    fontFamily: "CinzelDecorative_700Bold",
    fontSize: 13,
    color: Colors.textGold,
    letterSpacing: 2,
    textShadowColor: "rgba(212,175,55,0.7)",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
  actionBtnSub: {
    fontFamily: "ExoTwo_600SemiBold",
    fontSize: 9,
    color: Colors.textDim,
    letterSpacing: 1,
    marginTop: 2,
  },
});
