// ─── Project class ─────────────────────────────────

class Project {
  static totalProjects = 0
  constructor(projectId, title, budget) {
    this.projectId = projectId
    this.title = title
    this.budget = budget
    this.status = "Pending"
    Project.totalProjects++
  }

  updateStatus(status) {
    this.status = status
    console.log(`Project "${this.title}" status updated to ${this.status}`)
  }

  displayProject() {
    console.log(
      `Project: ${this.title} | Status: ${this.status} | Budget: ₦${this.budget}`
    )
  }

  static getTotalProjects() {
    return Project.totalProjects
  }
}

// ─── Client class ─────────────────────────────────

class Client {
  static totalClients = 0
  constructor(clientId, name, email) {
    this.clientId = clientId
    this.name = name
    this.email = email
    this.projects = []
    Client.totalClients++
  }

  assignProject(project) {
    this.projects.push(project)
    console.log(`${this.name} assigned project "${project.title}"`)
  }

  viewProjects() {
    console.log(`Projects for ${this.name}:`)
    this.projects.forEach(p => p.displayProject())
  }

  static getTotalClients() {
    return Client.totalClients
  }
}

// ─── Usage ────────────────────────────────────────

const client1 = new Client("C001", "Tech Corp", "tech@corp.com")
const client2 = new Client("C002", "Design Studio", "design@studio.com")

const project1 = new Project("P001", "Website Redesign", 150000)
const project2 = new Project("P002", "Mobile App UI", 200000)

client1.assignProject(project1)
client2.assignProject(project2)

project1.updateStatus("In Progress")
project2.updateStatus("Completed")

client1.viewProjects()
client2.viewProjects()

console.log(`Total clients: ${Client.getTotalClients()}`)
console.log(`Total projects: ${Project.getTotalProjects()}`)