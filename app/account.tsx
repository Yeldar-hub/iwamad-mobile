import React, { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Redirect } from 'expo-router';
import { useAuth } from '../src/context/AuthContext';
import { signOutUser } from '../src/lib/auth';
import { decodeTokenPayload } from '../src/lib/jwt';

export default function AccountScreen() {
  const { user, status } = useAuth();
  const [expiresInMin, setExpiresInMin] = useState<number | null>(null);

  useEffect(() => {
    if (!user) {
      setExpiresInMin(null);
      return;
    }
    let cancelled = false;
    user.getIdToken().then((token) => {
      if (cancelled) return;
      const payload = decodeTokenPayload(token);
      const minutes = Math.round((payload.exp * 1000 - Date.now()) / 60000);
      setExpiresInMin(minutes);
    });
    return () => {
      cancelled = true;
    };
  }, [user]);

  if (status === 'loading') {
    return (
      <View style={styles.container}>
        <Text style={styles.infoText}>Checking sign-in</Text>
      </View>
    );
  }

  if (!user) {
    return <Redirect href="/login" />;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.infoText}>Signed in as {user.email}</Text>
      {expiresInMin !== null && (
        <Text style={styles.subText}>Token expires in {expiresInMin} min</Text>
      )}

      <Pressable
        onPress={() => signOutUser()}
        accessibilityRole="button"
        style={({ pressed }) => [
          styles.signOutButton,
          pressed && styles.buttonPressed,
        ]}
      >
        <Text style={styles.signOutButtonText}>Sign out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F8FAFC',
    gap: 12,
  },
  infoText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#0F172A',
  },
  subText: {
    fontSize: 15,
    color: '#475569',
  },
  signOutButton: {
    minHeight: 48,
    backgroundColor: '#DC2626',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  signOutButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  buttonPressed: {
    opacity: 0.85,
  },
});
