
const getAllReadListFromLocalDB = () =>{
    const allReadList = localStorage.getItem("readList");
    // console.log(allReadList, "ReadList from local DB");

    if (allReadList) return JSON.parse(allReadList);

    return [];

}

const addToLocalDB = (book) => {
    const allBooks = getAllReadListFromLocalDB();
    const isAlreadyExist = allBooks.find(bk => bk.bookId === book.bookId)
    if(!isAlreadyExist) {
        // 
    } else{
        // Ei data ta Local DB te add korte hobe
        allBooks.push(book);
        localStorage.setItem("readList", JSON.stringify(allBooks))}

}

export {getAllReadListFromLocalDB, addToLocalDB};