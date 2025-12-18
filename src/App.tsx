import '@/App.css'
import { FindUsers } from '@/components/FindUsers'
import { FindUsersCustomHook } from '@/components/FindUsersCustomHook'
import { FindUsersImportedHook } from '@/components/FindUsersImportedHook'
import { FindUsersInjectedHook } from '@/components/FindUsersInjectedHook'
import { useUserCollection, useUserCollectionMock } from '@/hooks/useUserCollection'

function App() {
  return (
    <div className="container">
      <h1>Custom Hooks Demo</h1>
      <div className="grid">
        <FindUsers title="Find Users Coupled React Hooks" />
        <FindUsersCustomHook title="Find Users Coupled Custom Hook (Same File)" />
        <FindUsersImportedHook title="Find Users Coupled Custom Hook (Imported)" />
        <FindUsersInjectedHook title="Find Users Decoupled Custom Hook (Injection)" useUserCollection={useUserCollection} />
        <FindUsersInjectedHook title="Find Users Decoupled Custom Hook (Mock Injection)" useUserCollection={useUserCollectionMock} />
      </div>
    </div>
  )
}

export default App
