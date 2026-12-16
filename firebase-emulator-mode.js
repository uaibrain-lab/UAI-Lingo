// The offline-first production build NEVER connects to an emulator by accident.
// The test switch works only on loopback HTTP origins and must be explicit.
export function resolveFirebaseEmulators(settings,location){
 if(!settings||settings.enabled!==true)return null;
 const hostname=String(location?.hostname||'').toLowerCase();
 const protocol=String(location?.protocol||'');
 if(protocol!=='http:'||!['127.0.0.1','localhost','[::1]'].includes(hostname))
  throw Error('Emulators permitidos apenas via HTTP em localhost. Conexão Firebase bloqueada.');
 const authPort=settings.authPort??9099,firestorePort=settings.firestorePort??8080;
 for(const port of [authPort,firestorePort])if(!Number.isInteger(port)||port<1024||port>65535)
  throw Error('Porta de Emulator inválida; conexão Firebase bloqueada.');
 return {authUrl:`http://127.0.0.1:${authPort}`,firestoreHost:'127.0.0.1',firestorePort};
}
