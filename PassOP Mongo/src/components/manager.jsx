import React, { useEffect, useRef, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';
const Manager = () => {
    const imgRef = useRef(null);
    const passwordRef = useRef();
    const [form, setForm] = useState({ site: "", username: "", password: "" });
    const [passwordArray, setPasswordArray] = useState([]);

    const getPassword = async () => {
        let req = await fetch("http://localhost:3000/")
        let passwords = await req.json()
        setPasswordArray(passwords)
        console.log(passwords)
    }
    useEffect(() => {
        getPassword()
    }, []);

    const copyText = (text) => {
        toast('🦄 Copy To ClickBoard!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",

        });
        navigator.clipboard.writeText(text)
    }
    const showPassword = () => {
        if (imgRef.current) {
            if (imgRef.current.src.endsWith("/icon/hide.png")) {
                imgRef.current.src = "/icon/show.png";
                passwordRef.current.type = "password";
            } else {
                imgRef.current.src = "/icon/hide.png";
                passwordRef.current.type = "text";
            }
        }
    };

    const savePassword = async () => {

        await fetch("http://localhost:3000/", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: form.id }) })
        if (form.site.length > 3 && form.username.length > 3 && form.password.length > 3) {
            toast('🦄 Password Save', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",

            });
            setPasswordArray([...passwordArray, { ...form, id: uuidv4() }])
            await fetch("http://localhost:3000/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, id: uuidv4() }) })
            //localStorage.setItem("passwords",JSON.stringify([...passwordArray,{...form,id:uuidv4()}]))
            console.log(...passwordArray, form)
            setForm({ site: "", username: "", password: "" })

        }
        else {
            toast('🦄 Error Password Not save')
        }
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const deletePassword = async (id) => {
        toast('🦄 Password Detelete!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",

        });
        let confirmDelete = confirm("Are you sure you want to delete this password?");
        if (confirmDelete) {
            setPasswordArray(passwordArray.filter(item => item.id !== id))
            let res = await fetch("http://localhost:3000/", { method: "DELETE", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id }) })
            // localStorage.setItem("passwords", JSON.stringify(passwordArray.filter(item => item.id !== id)))

        }
    }
    const editPassword = (id) => {

        console.log("edit password", id)
        setForm({ ...passwordArray.filter(i => i.id === id)[0], id: id })
        setPasswordArray(passwordArray.filter(item => item.id !== id))

    }

    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            />
            <div className="p-2 md:px-0 md:container mx-auto min-h-[83vh]">
                <h1 className="text-4xl font-bold text-center">
                    <span className="text-green-700">&lt;</span>
                    Pass
                    <span className="text-green-700">OP/&gt;</span>
                </h1>
                <p className="text-green-900 text-lg text-center">Your own Password Manager</p>
                <div className="text-black flex flex-col p-4 gap-8 items-center">
                    <input
                        onChange={handleChange}
                        value={form.site}
                        placeholder="Enter Website URL"
                        className="rounded-full border border-green-500 w-full py-1 p-4"
                        type="text"
                        name="site"
                    />
                    <div className=" flex flex-col md:flex-row w-full justify-between gap-8">
                        <input
                            onChange={handleChange}
                            value={form.username}
                            name="username"
                            placeholder="Enter Username"
                            type="text"
                            className="rounded-full border border-green-500 w-full py-1 p-4"
                        />
                        <div className="relative">
                            <input
                                ref={passwordRef}
                                onChange={handleChange}
                                name="password"
                                value={form.password}
                                placeholder="Enter Password"
                                type="password"
                                className="rounded-full border border-green-500 w-full py-1 p-4"
                            />
                            <span className="absolute right-0 top-0">
                                <img
                                    ref={imgRef}
                                    onClick={showPassword}
                                    className="p-1 cursor-pointer rounded-full"
                                    width={40}
                                    src="/icon/show.png"
                                    alt="Toggle visibility"
                                />
                            </span>
                        </div>
                    </div>
                    <button
                        onClick={savePassword}
                        className="flex justify-center items-center bg-green-500 gap-2 border-2 border-green-900 rounded-full px-4 py-2 w-fit hover:bg-green-300"
                    >
                        <lord-icon
                            src="https://cdn.lordicon.com/ueoydrft.json"
                            trigger="hover"
                            style={{ width: "40px", height: "40px" }}
                        >
                        </lord-icon>
                        Save Password
                    </button>
                </div>

                <div className="password">
                    <h2 className="font-bold text-2xl py-4">Your Passwords</h2>
                    {passwordArray.length === 0 ? <div>No Passwords to Show</div> : (
                        <table className="table-auto w-full rounded-md overflow-hidden mb-10">
                            <thead className="bg-green-800 text-white">
                                <tr>
                                    <th className="py-1.5">Site</th>
                                    <th className="py-1.5">Username</th>
                                    <th className="py-1.5">Password</th>
                                    <th className="py-1.5">Action</th>
                                </tr>
                            </thead>
                            <tbody className="bg-green-100">
                                {passwordArray.map((item, index) => (
                                    <tr key={index}>
                                        <td className=" text-center w-32 py-2 ">
                                            <div className='flex items-center justify-center'>
                                                <a href={item.site} target="_blank" rel="noopener noreferrer">{item.site}</a>
                                                <div className="lordiconcopy size-7 cursor-pointer" onClick={() => copyText(item.site)}>
                                                    <lord-icon
                                                        src="https://cdn.lordicon.com/iykgtsbt.json"
                                                        trigger="hover"
                                                        style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                                    >
                                                    </lord-icon>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="text-center w-32 py-2">
                                            <div className='flex items-center justify-center'>
                                                <span>{item.username}</span>
                                                <div className=" lordiconcopy size-7 cursor-pointer" onClick={() => copyText(item.username)}>
                                                    <lord-icon
                                                        src="https://cdn.lordicon.com/iykgtsbt.json"
                                                        trigger="hover"
                                                        style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                                    >
                                                    </lord-icon>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="text-center w-32 py-2">
                                            <div className='flex items-center justify-center'>
                                                <span>{"*".repeat(item.password.length)}</span>
                                                <div className="lordiconcopy size-7 cursor-pointer" onClick={() => copyText(item.password)}>
                                                    <lord-icon
                                                        src="https://cdn.lordicon.com/iykgtsbt.json"
                                                        trigger="hover"
                                                        style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}
                                                    >
                                                    </lord-icon>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="text-center w-32 py-2" onClick={() => { editPassword(item.id) }}>
                                            <span className='cursor-pointer mx-1' ><lord-icon
                                                src="https://cdn.lordicon.com/gwlusjdu.json"
                                                trigger="hover"
                                                style={{ "width": "25px", "height": "25px" }}>
                                            </lord-icon></span>
                                            <span className='cursor-pointer mx-1' onClick={() => { deletePassword(item.id) }}><lord-icon
                                                src="https://cdn.lordicon.com/skkahier.json"
                                                trigger="hover"
                                                style={{ "width": "25px", "height": "25px" }}>
                                            </lord-icon></span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </>
    );
};

export default Manager;
