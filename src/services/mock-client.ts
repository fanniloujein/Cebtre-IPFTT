/**
 * Simule la latence d'un vrai appel réseau. Chaque service de feature
 * l'utilise pour retourner ses données Mock, afin que le passage à un vrai
 * appel API (étape 4) ne change que le corps de la fonction, jamais sa
 * signature (toujours une Promise).
 */
export function simulateApiDelay<T>(data: T, ms = 400): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(data), ms));
}
