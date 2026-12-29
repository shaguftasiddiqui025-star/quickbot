import { tool } from "langchain"
import * as z from "zod"
import fs from "node:fs/promises"



export const readFileTool = tool(
    async ({ filePath }) => {
        try {
            const content = await fs.readFile(filePath, "utf-8")
            return content
        } catch (error) {
            return `Failed to read file at ${filePath}: ${error.message}`
        }
    },
    {
        name: "read_file",
        description: "Reads the content of a file given its file path",
        schema: z.object({
            filePath: z.string().describe("The path to the file to read")
        })
    }
)


export const createFilesTool = tool(
    async ({ files }) => {
        const results = await Promise.all(files.map(async ({ filePath, content }) => {
            await fs.writeFile(filePath, content, "utf-8")
            return `Successfully created file at ${filePath}`
        }))

        return JSON.stringify(results)
    },
    {
        name: "create_files",
        description: "Creates multiple files with the specified content",
        schema: z.object({
            files: z.array(z.object({
                filePath: z.string().describe("The path to the file to create"),
                content: z.string().describe("The content to write to the file")
            }))
        })
    }
)


export const listFilesTool = tool(
    async ({ }) => {
        const files = await fs.readdir(".")
        return files.join("\n")
    },
    {
        name: "list_files",
        description: "Lists all files in the current directory",
        schema: z.object({})
    }
)

export const updateFilesTool = tool(
    async ({ edits }) => {

        const results = await Promise.all(edits.map(async ({ filePath, oldContent, newContent }) => {

            const fileContent = await fs.readFile(filePath, "utf-8")
            const updatedContent = fileContent.replace(oldContent, newContent)
            await fs.writeFile(filePath, updatedContent, "utf-8")

            return `file updated at ${filePath}`
        }))

        return results.join("\n")

    },
    {
        name: "update_files",
        description: "Updates multiple files with the specified edits",
        schema: z.object({
            edits: z.array(z.object({
                filePath: z.string().describe("The path to the file to update"),
                oldContent: z.string().describe("The old content of the file that should be replaced"),
                newContent: z.string().describe("The new content to replace the old content with")
            }))
        })
    }
)

export default [ readFileTool, createFilesTool, listFilesTool, updateFilesTool ]