import React, {  } from 'react';
// import { debounce } from "./utils";

const AutocompleteWithCart = () => {

    const [search, setSearch] = React.useState('');
    const [isLoading, setIsLoading] = React.useState(false);
    const [isDetailsLoading, setIsDetailsLoading] = React.useState(false);

    const [titleData, setTitleData] = React.useState([]);
    const [cartDetailData, setCartDetailData] = React.useState(null);
    const [addedCartItems, setAddedCartItems] = React.useState([]);
    const [showDrop, setShowDrop] = React.useState(false);
    const [showcart, setShowCart] = React.useState(false);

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

    const totalPriceOfCart = React.useMemo(() => {
        return addedCartItems.reduce((acc, current) => acc+current.price, 0);
    }, [addedCartItems])

    const filteredData = titleData.filter(data => data.title.toLowerCase().includes(search.toLowerCase()));

    const fetchDetails = async (id) => {
        try {
            setIsDetailsLoading(true);
            const resp = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
                method: "GET"
            });
            const detailsData = await resp.json();
            setCartDetailData(detailsData);
        }
        catch(err) {
            console.log(err);
        }
        finally {
            setIsDetailsLoading(false);
        }
    }
    
    const showDetails = (id) => {
        setShowDrop(false);
        fetchDetails(id);
    }

    const addToCart = (details) => {
        console.log(details);
        setAddedCartItems([
            ...addedCartItems,
            details
        ]);
        console.log(addedCartItems)
    };

    const showDropdown = (value) => {
        setShowDrop(value);
    }

    const showCartSection = () => {
        setShowCart(!showcart)
    }

    const removeFromCart = (id) => {
        setAddedCartItems(addedCartItems.filter((cart) => cart.id !== id));
    }


    return (
        <>
        <div>
          <h1>Autocomplete with Cart Functionality</h1>
          <button onClick={showCartSection}>
            {showcart ? 'Hide Cart' : 'Show Cart'}
          </button>
          {
          <div className='autocomplete-search'>
            <input className='search-input' value={search} onChange={(e) => onInputChange(e.target.value)} onFocus={() => showDropdown(true)} type='text' name='searchTitle' placeholder='Search...' />
            {
                filteredData.length && search.length && showDrop ? (
                <ul className='autocomplete-data'>
                        {
                            filteredData.map((data) => (
                                <li key={data.id} onClick={() => showDetails(data.id)}>
                                    {data.title}
                                </li>
                            ))
                        }
            </ul>
                ) : null
            }
          </div>
          }
          <div className='card'>
            {
                cartDetailData && (
                    <>
            <h1>Details</h1>

                        <p>
                            Name: {cartDetailData.title}
                        </p>
                        <p>
                            Price: {cartDetailData.price || 0}
                        </p>
                        <button onClick={() => addToCart(cartDetailData)}>
                            Add to Cart
                        </button>
                    </>
                )
            }
          </div>
          {
            showcart && 
          <div>
            <h1>
                Cart Section
            </h1>
            {
                addedCartItems.length ? (
                    <>
                    <ul>
                        {
                            addedCartItems.map((cartData) => (
                                <li style={{display: 'flex', alignItems: 'center    '}} key={cartData.id}>
                                    <span>
                                        {cartData.title}
                                    </span>
                                    <span style={{marginLeft: 'auto'}}>
                                        Price : {cartData.price || 0} 
                                    </span>
                                    <span style={{color: 'red', cursor: 'pointer', marginLeft: '15px'}} onClick={() => removeFromCart(cartData.id)}>
                                        x
                                    </span>
                                </li>
                            ))
                        }
                    </ul>
                    <p>Total: {totalPriceOfCart || 0}</p>
                    </>
                ) : (
                    <p>
                        Cart is empty
                    </p>
                )
            }
                <div>

                </div>
          </div>
}
        </div>
        </>
    )
}

export default AutocompleteWithCart;