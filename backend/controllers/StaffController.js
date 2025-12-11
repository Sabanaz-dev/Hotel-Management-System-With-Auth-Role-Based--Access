import Staff from "../models/StaffModel.js"

const createStaff = async (req, res) => {
    try {
        let { name, email, phone, role, salary, shift, address, joiningDate, imageUrl, status,  } = req.body
        const existedStaff = await Staff.findOne({ email })
        if (existedStaff) {
            return res.status(409).json({ success: false, message: `Staff ${email} already exists` })
        }
        const staff = await Staff.create({ name, email, phone, role, salary, shift, address, joiningDate, imageUrl, status, })
        return res.status(201).json({ success: true, staff })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}
const fetchStaffs = async (req, res) => {
    try {
        const staff = await Staff.find();
        return res.status(200).json({ success: true, staff })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const fetchStaffsById = async (req, res) => {
    try {
        const staffId = req.params.id

        const staff = await Staff.findById(staffId);

        return res.status(200).json({ success: true, staff })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}

const updateStaff = async (req, res) => {
    try {
        const staffId = req.params.id

        const existedStaff = await Staff.findOne({ _id: staffId })

        if (!existedStaff) {
            return res.status(404).json({ success: false, message: `Staff does not exists` })
        }


        const { name, email, phone, role, salary, shift, address, joiningDate, imageUrl, status, } = req.body

        await Staff.findByIdAndUpdate(staffId, {name, email, phone, role, salary, shift, address, joiningDate, imageUrl, status, });

        const updatedStaff = await Staff.findOne({ _id: staffId })


        return res.status(200).json({ success: true, updated_staff: updatedStaff })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}
const deleteStaff = async (req, res) => {
    try {
        const staffId = req.params.id

        const existedStaff = await Staff.findOne({ _id: staffId })

        if (!existedStaff) {
            return res.status(404).json({ success: false, message: `Staff does not exists` })
        }

        await Staff.findByIdAndDelete(staffId)

        return res.status(200).json({ success: true, message: "Staff deleted successfully" })
    }
    catch (err) {
        return res.status(500).json({ success: false, message: "Internal Server error", error: err })
    }
}
export {
    createStaff, fetchStaffs, fetchStaffsById, updateStaff, deleteStaff
}
