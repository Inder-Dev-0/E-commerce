import axios from "axios"
import { useEffect, useState } from "react"
import { backendUrl, currency } from "../App"
import { toast } from "react-toastify"
import { useToken } from "../context/TokenContext"

const List = () => {

    const [ list, setList ] = useState([])
    const { token } = useToken()

    const fetchList = async () => {
        try {
            const response = await axios.get(backendUrl + "/api/product/list") // Adjust the endpoint as needed
            if (response.status === 200) {
                setList(response.data.products)
            } else {
                toast.error(response.data.message || 'Failed to fetch list')
            }
        } catch (error) {
            console.error('Error fetching list:', error)
            toast.error(error.message)
        }
    }

    const deleteProduct = async (id) => {
        try {
            const response = await axios.post(backendUrl + "/api/product/remove", { id }, { headers: { token } })
            if (response.status === 200) {
                toast.success(response.data.message)
                await fetchList() // Refresh the list after deletion
            } else {
                toast.error(response.data.message || 'Failed to delete product')
            }
        } catch (error) {
            console.error('Error deleting product:', error)
            toast.error(error.message)
        }
    }

    useEffect(() => {
        fetchList()
    }, [])

    return <>
        <p className="mb-2">All Product List</p>
        <div className="flex flex-col gap-2 mb-4">
            <div className="hidden md:grid grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center py-1 px-2 border border-gray-300 bg-gray-200 text-sm">
                <b>Image</b>
                <b>Name</b>
                <b>Price</b>
                <b>Category</b>
                <b className="text-center">Action</b>
            </div>

            {
                list.map((item) => (
                    <div key={item._id} className="grid grid-cols-[1fr_3fr-1fr] md:grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center gap-2 py-1 px-2 border border-gray-300 text-sm">
                        <img className="w-16 object-cover" src={item.image[0]} alt={item.name} />
                        <p>{item.name}</p>
                        <p>{item.category}</p>
                        <p>{currency}{item.price}</p>
                        <p onClick={() => deleteProduct(item._id)} className="text-right md:text-center cursor-pointer text-lg">X</p>
                    </div>
                ))
            }
        </div>
    </>
}

export default List