// This will be run in browser console to check localStorage
console.log('LaunchDarkly localStorage keys:');
for (let i = 0; i < localStorage.length; i++) {
  const key = localStorage.key(i);
  if (key && key.includes('launchdarkly') || key.includes('ld')) {
    console.log(key, ':', localStorage.getItem(key));
  }
}
