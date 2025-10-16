import React, {  } from 'react';
// import { debounce } from "./utils";

const FetchAndSearchTitles = () => {

    const [search, setSearch] = React.useState('');
    const [isLoading, setIsLoading] = React.useState(false);

    const [titleData, setTitleData] = React.useState([]);

    const onInputChange = (value) => { 
        setSearch(value);
    };

    React.useEffect(() => {
        const fetchData = async () => {
            try {
                setIsLoading(true);
                const resp = await fetch('https://jsonplaceholder.typicode.com/posts', {
                    method: 'GET'
                });

                const titleDataFetched = await resp.json();
                setTitleData(titleDataFetched);
            }
            catch(err) {
                console.log(err);
            }
            finally {
                setIsLoading(false);
            }
        };

        fetchData();

        return () => {

        }
    }, []);

    const filteredData = titleData.filter(data => data.title.toLowerCase().includes(search.toLowerCase()));

    return (
        <>
        <div>
          <h1>Fetch and Search Titles</h1>
          {
          <div className='input-search'>
            <input className='search-input' value={search} onChange={(e) => onInputChange(e.target.value)} type='text' name='searchTitle' placeholder='Search...' />
            {
                filteredData.length ? (
                <ul className='data'>
                        {
                            filteredData.map((data) => (
                                <li key={data.id}>
                                    {data.title}
                                </li>
                            ))
                        }
            </ul>
                ) : (
                    <div>
                        Data not found
                    </div>
                )
            }
          </div>
          }
        </div>
        </>
    )
}

export default FetchAndSearchTitles;