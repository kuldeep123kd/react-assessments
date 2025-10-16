import React from 'react'
import './App.css'
import AutocompleteWithCart from './AutocompleteWithCart'
import FetchAndSearchTitles from './FetchAndSearchTitles'

const tabsJson = [
  {
    id: 1,
    name: 'Fetch Titles'
  },
  {
    id: 2,
    name: 'Auto Complete'
  }
]

function App() {


  const [tabs, setTabs] = React.useState(tabsJson);
  const [activeTab, setActiveTab] = React.useState(1);

  const selectTab = (id) => {
    setActiveTab(id);
  }

  return (
    <>
      <div>
        <ul className='tabs'>
          {
            tabs.map((tab) => (
              <li key={tab.id} onClick={() => selectTab(tab.id)} className={`${activeTab === tab.id ? 'active' : ''}`}>
                {tab.name}
          </li>
            ))
          }
        </ul>
      </div>
      <div>
        {
          activeTab === 1 && <FetchAndSearchTitles />
        }
        {
          activeTab === 2 && <AutocompleteWithCart />
        }
      </div>
    </>
  )
}

export default App
