import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
    Easing,
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

const EMOJIS = ['⭐', '🎉', '✨', '🌟', '💫'];
const PARTICLE_COUNT = 10;

function Particle({
    angle,
    distance,
    delay,
    emoji,
    onDone,
}: {
    angle: number;
    distance: number;
    delay: number;
    emoji: string;
    onDone?: () => void;
}) {
    const progress = useSharedValue(0);

    useEffect(() => {
        progress.value = withDelay(
            delay,
            withTiming(1, { duration: 700, easing: Easing.out(Easing.cubic) }, (finished) => {
                if (finished && onDone) scheduleOnRN(onDone);
            }),
        );
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const style = useAnimatedStyle(() => {
        const dx = Math.cos(angle) * distance * progress.value;
        const dy = Math.sin(angle) * distance * progress.value;
        return {
            transform: [
                { translateX: dx },
                { translateY: dy },
                { scale: 1 - progress.value * 0.4 },
            ],
            opacity: 1 - progress.value,
        };
    });

    return <Animated.Text style={[styles.emoji, style]}>{emoji}</Animated.Text>;
}

export default function ParticleBurst({ onComplete }: { onComplete?: () => void }) {
    return (
        <View pointerEvents="none" style={styles.container}>
            {Array.from({ length: PARTICLE_COUNT }).map((_, i) => (
                <Particle
                    key={i}
                    angle={(i / PARTICLE_COUNT) * Math.PI * 2}
                    distance={60 + Math.random() * 40}
                    delay={i * 20}
                    emoji={EMOJIS[i % EMOJIS.length]}
                    onDone={i === PARTICLE_COUNT - 1 ? onComplete : undefined}
                />
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 10,
    },
    emoji: {
        position: 'absolute',
        fontSize: 28,
    },
});
