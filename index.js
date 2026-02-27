const prompt = require('prompt-sync')({ sigint: true }); 

/*const tickets = JSON.parse(localStorage.getItem('tickets', JSON.stringify(tickets))) || []
let lastId = Number(localStorage.getItem('lastId')) || 5001
let title = prompt("Title: ")
let description = prompt("description: ")
let category = prompt("category: ") // database, network, hardware, software, erp, other
let submittedBy = prompt("Submited by: ")
let department = prompt("Department: ") // production, design, development, security, network, 
let assignedTo = prompt('Assigned to: ')

let priority = autoPriority() // critical > high > medium > low
let status = ticketStatusUpdate() // open -> inprogress -> resolved -> closed  
let notes = [] // object array taking { tkt id, text, author/assignedTo}

 let updatedAt = new Date().toLocaleString()

const createTicket = () => {
    lastId += 1
    tickets.push({
        id: lastId,
        Title: title,
        Description: description,
        Category: category,
        Priority: priority,
        Status: status,
        SubmitedBy : submittedBy,
        Department: department,
        CreatedAt: new Date().toLocaleString(),
        UpdatedAt: updatedAt,
        AssignedTo: assignedTo,
        Notes: notes
    })
    localStorage.setItem('lastId',lastId)
    localStorage.setItem('tickets', tickets)
}

const autoPriority = () => {
    const desLower = description.toLowerCase()
    const catLower = category.toLowerCase()
    const titleLower = title.toLowerCase()
    const depLower = department.toLowerCase()

    const isinfra = catLower==='database' || catLower==='network'
    
    const criticalWords = desLower.includes('down') || 
        desLower.includes('timeout')||
        titleLower.includes('down') ||
        titleLower.includes('failure')

    const productionStop = titleLower.includes('line down') ||
        titleLower.includes('production stop') ||
        desLower.includes('line down') ||
        desLower.includes('production stop')

    if ( (isinfra && criticalWords) || productionStop) {
        priority = 'critical'
    } else if(isinfra || (catLower === 'erp' && (depLower === 'production' || depLower ==='shipping'))){
        priority = 'high'
    } else if (catLower === 'hardware' || catLower === 'software') {
        priority = 'medium'
    } else {
        priority = 'low'
    }
}

const ticketStatusUpdate =(status, assignto, resolved, kickback) => {

    switch(status) {
        case 'open':
            return assignto ? 'resloved' : 'open'

        case 'in-progress':
            return resolved ? 'resolved' : 'in-progress'
        
        case 'resloved':
            return kickback ? 'open' : 'closed'
        default:
            return  'open'
    }
}


const addNotes =() => {

}
*/
const tickets = [
  {
    id: 1,
    title: "Login API not working",
    description: "Users are unable to login using email OTP",
    status: "open",
    priority: "high",
    category: "backend",
    Department: "Security",
    assignedTo: "He",
    createdAt: "2026-02-18"
  },
  {
    id: 2,
    title: "Navbar UI misaligned",
    description: "Navbar items overlap on mobile screen",
    status: "closed",
    priority: "medium",
    category: "frontend",
    Department: "devs",
    assignedTo: "Me",
    createdAt: "2026-02-17"
  },
  {
    id: 3,
    title: "Database connection timeout",
    description: "MySQL connection fails intermittently",
    status: "open",
    Priority: "low",
    category: "database",
     Department: "Data",
    assignedTo: "Ve",
    createdAt: "2026-02-16"
  }
];
/*
const getOpenTickets = (list) => {
    const openTicket = list.filter(tickets => tickets.status === 'open')
    return openTicket
}


const ticketByPriority = (priority) => {
    let pror = priority.toLowerCase()
    if(pror === 'critical'){
        return tickets.filter(tickets => tickets.Priority === 'critical')
    } else if (pror === 'high'){
        return tickets.filter(tickets => tickets.Priority === 'high')
    } else if (pror === 'medium'){
        return tickets.filter(tickets => tickets.Priority === 'medium')
    } else {
        return tickets.filter(tickets => tickets.Priority === 'low')
    }
    
}

const ticketCategory = (category) => {
    return tickets.filter(tickets =>tickets.category.toLowerCase()=== category.toLowerCase())
}

const ticketByDepartment = (dep) => {
    D = dep.toLowerCase()
    if(D) {
        return tickets.filter(tickets => tickets.Department ===dep)
    }
}


const myTicket = (assignedto) => {
    if (assignedto) {
        return tickets.filter(tickets=> tickets.assignedTo === assignedto)
    }
}
*/



const sortByPriority = () => {
  const priorityOrder = {
    critical: 1,
    high: 2,
    medium: 3,
    low: 4
  };

  return [...tickets].sort((a, b) => 
    priorityOrder[a.priority.toLowerCase()] - 
    priorityOrder[b.priority.toLowerCase()]
  );
};
console.log(sortByPriority())

/*

const sortByAge = () => {

}

const getNxtTicket = () => {
    if (tickets.Priority ==='critical') {
        return tickets.find(tickets=> tickets.Priority ==='critical')
    } else if (tickets.Priority ==='hign') {
        return tickets.find(tickets=> tickets.Priority ==='hign')
    } else if (tickets.Priority ==='medium') {
        return tickets.find(tickets=> tickets.Priority ==='medium')
    } else {
        return tickets.find(tickets=> tickets.Priority ==='low')
    }
}

const ticketSumary = () => {

}

const  colseResolved = () => {
    if (tickets.Status === 'resolved') {
        tickets.Status = 'closed'
    }
}

const resignTicket = (emp1, emp2) => {

}
*/