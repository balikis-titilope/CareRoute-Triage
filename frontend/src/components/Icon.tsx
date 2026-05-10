import React from 'react';
import { View } from 'react-native';

interface IconProps {
  name: string;
  size?: number;
  color?: string;
}

/**
 * High-Fidelity Pure JS Icon component.
 * Uses minimalist line-art style with borders for a premium feel.
 */
export const Icon = ({ name, size = 24, color = '#2B5783' }: IconProps) => {
  const s = size;
  const c = color;
  const bw = 1.5; // Border width for line-art

  switch (name) {
    case 'grid': // For Dashboard
      return (
        <View style={{ width: s, height: s, padding: s * 0.1, flexWrap: 'wrap', flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
          {[1, 2, 3, 4].map((i) => (
            <View key={i} style={{ width: s * 0.3, height: s * 0.3, borderWidth: bw, borderColor: c, margin: 1, borderRadius: 1 }} />
          ))}
        </View>
      );
    case 'asterisk': // For Queue
      return (
        <View style={{ width: s, height: s, justifyContent: 'center', alignItems: 'center' }}>
          {[0, 60, 120].map((deg) => (
            <View key={deg} style={{ position: 'absolute', width: bw, height: s * 0.6, backgroundColor: c, transform: [{ rotate: `${deg}deg` }] }} />
          ))}
        </View>
      );
    case 'arrow-right':
      return (
        <View style={{ width: s, height: s, justifyContent: 'center', alignItems: 'center' }}>
          <View style={{ width: s * 0.6, height: bw, backgroundColor: c }} />
          <View style={{ width: s * 0.3, height: bw, backgroundColor: c, position: 'absolute', right: s * 0.2, top: s * 0.35, transform: [{ rotate: '45deg' }] }} />
          <View style={{ width: s * 0.3, height: bw, backgroundColor: c, position: 'absolute', right: s * 0.2, bottom: s * 0.35, transform: [{ rotate: '-45deg' }] }} />
        </View>
      );
    case 'check-circle':
      return (
        <View style={{ width: s, height: s, justifyContent: 'center', alignItems: 'center' }}>
          <View style={{ width: s * 0.9, height: s * 0.9, borderRadius: s * 0.45, borderWidth: bw, borderColor: c, justifyContent: 'center', alignItems: 'center' }}>
            <View style={{ width: s * 0.4, height: bw, backgroundColor: c, transform: [{ rotate: '45deg' }], position: 'absolute', bottom: s * 0.35, left: s * 0.3 }} />
            <View style={{ width: s * 0.2, height: bw, backgroundColor: c, transform: [{ rotate: '-45deg' }], position: 'absolute', bottom: s * 0.25, left: s * 0.22 }} />
          </View>
        </View>
      );
    case 'bell':
      return (
        <View style={{ width: s, height: s, justifyContent: 'center', alignItems: 'center' }}>
          <View style={{ width: s * 0.55, height: s * 0.5, borderTopLeftRadius: s * 0.25, borderTopRightRadius: s * 0.25, borderWidth: bw, borderColor: c, borderBottomWidth: 0, marginTop: -s * 0.1 }} />
          <View style={{ width: s * 0.7, height: bw, backgroundColor: c }} />
          <View style={{ width: s * 0.2, height: s * 0.1, borderBottomLeftRadius: s * 0.1, borderBottomRightRadius: s * 0.1, borderWidth: bw, borderColor: c, borderTopWidth: 0, marginTop: 1 }} />
        </View>
      );
    case 'search':
      return (
        <View style={{ width: s, height: s, justifyContent: 'center', alignItems: 'center' }}>
          <View style={{ width: s * 0.55, height: s * 0.55, borderRadius: s * 0.275, borderWidth: bw, borderColor: c, marginTop: -s * 0.1, marginLeft: -s * 0.1 }} />
          <View style={{ width: s * 0.35, height: bw, backgroundColor: c, transform: [{ rotate: '45deg' }], position: 'absolute', bottom: s * 0.2, right: s * 0.2 }} />
        </View>
      );
    case 'user':
      return (
        <View style={{ width: s, height: s, justifyContent: 'center', alignItems: 'center' }}>
          <View style={{ width: s * 0.8, height: s * 0.8, borderRadius: s * 0.4, borderWidth: bw, borderColor: c, justifyContent: 'center', alignItems: 'center' }}>
             <View style={{ width: s * 0.25, height: s * 0.25, borderRadius: s * 0.125, borderWidth: bw, borderColor: c, marginTop: -2 }} />
             <View style={{ width: s * 0.5, height: s * 0.25, borderTopLeftRadius: s * 0.2, borderTopRightRadius: s * 0.2, borderWidth: bw, borderColor: c, borderBottomWidth: 0, position: 'absolute', bottom: s * 0.1 }} />
          </View>
        </View>
      );
    case 'calendar':
      return (
        <View style={{ width: s, height: s, justifyContent: 'center', alignItems: 'center' }}>
          <View style={{ width: s * 0.65, height: s * 0.6, borderWidth: bw, borderColor: c, borderRadius: 2 }}>
            <View style={{ width: '100%', height: bw, backgroundColor: c, position: 'absolute', top: s * 0.15 }} />
          </View>
          <View style={{ width: bw, height: s * 0.15, backgroundColor: c, position: 'absolute', top: s * 0.05, left: s * 0.3 }} />
          <View style={{ width: bw, height: s * 0.15, backgroundColor: c, position: 'absolute', top: s * 0.05, right: s * 0.3 }} />
        </View>
      );
    case 'clipboard':
      return (
        <View style={{ width: s, height: s, justifyContent: 'center', alignItems: 'center' }}>
          <View style={{ width: s * 0.6, height: s * 0.7, borderWidth: bw, borderColor: c, borderRadius: 2 }}>
            <View style={{ width: s * 0.3, height: s * 0.15, borderWidth: bw, borderColor: c, borderRadius: 1, position: 'absolute', top: -s * 0.1, alignSelf: 'center', backgroundColor: '#fff' }} />
          </View>
        </View>
      );
    case 'shield':
      return (
        <View style={{ width: s, height: s, justifyContent: 'center', alignItems: 'center' }}>
          <View style={{ width: s * 0.6, height: s * 0.7, borderWidth: bw, borderColor: c, borderBottomLeftRadius: s * 0.3, borderBottomRightRadius: s * 0.3, borderTopLeftRadius: 2, borderTopRightRadius: 2 }} />
        </View>
      );
    case 'activity':
      return (
        <View style={{ width: s, height: s, justifyContent: 'center', alignItems: 'center' }}>
          <View style={{ width: s * 0.7, height: s * 0.4, justifyContent: 'center' }}>
            <View style={{ width: '100%', height: bw, backgroundColor: c, position: 'absolute' }} />
            <View style={{ width: s * 0.1, height: s * 0.3, backgroundColor: c, position: 'absolute', left: s * 0.2, top: -s * 0.1 }} />
            <View style={{ width: s * 0.1, height: s * 0.5, backgroundColor: c, position: 'absolute', left: s * 0.4, top: -s * 0.2 }} />
          </View>
        </View>
      );
    default:
      return <View style={{ width: s, height: s, backgroundColor: c, borderRadius: 2 }} />;
  }
};
