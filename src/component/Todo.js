import * as React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/GridLegacy";
import DeleteIcon from "@mui/icons-material/Delete";
import CheckIcon from "@mui/icons-material/Check";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import TextField from "@mui/material/TextField";
import { useState } from "react";
import { Update } from "@mui/icons-material";
export default function Todo({
  title,
  description,
  handdelete,
  handEdit,
  handCheck,
  todo
}) {
  const [openDelete, setOpenDelete] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [newtitle, setnewtitle] = useState(title);
  const [newdescription, setdescription] = useState(description);

  // delet
  function modeldelet() {
    setOpenDelete(true);
  }
  function ModelCloseDelet() {
    setOpenDelete(false);
  }
  function handDeletclik() {
    handdelete(todo.id);
    setOpenDelete(false);
  }

  // edit

  function modeledit() {
    setOpenEdit(true);
  }
  function ModelCloseEdit() {
    setOpenEdit(false);
  }
  function handEditclick() {
    handEdit(todo.id, newtitle, newdescription);
    setOpenEdit(false);
  }
  // check
  function handCheckclick(){
    handCheck(todo.id)
  }

  return (
    <>
      {/* dialog delet */}
      <Dialog
        open={openDelete}
        onClose={ModelCloseDelet}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          {"هل انت متاكد من رغبتك من حذف هذه المهمه"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            تنبيه لا يمكنك التراجع عن الحذف بعد اتمامه
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={ModelCloseDelet}>اغلاق</Button>
          <Button onClick={handDeletclik}>قم بالحذف</Button>
        </DialogActions>
      </Dialog>

      {/* dialog */}

      <Dialog dir="rtl" open={openEdit}>
        <DialogTitle>{"تعديل المهمه"}</DialogTitle>
        <DialogContent>
          <form style={{ padding: "20px" }}>
            <TextField
              autoFocus
              required
              margin="dense"
              label="عنوان المهمه"
              type="text"
              fullWidth
              variant="standard"
              value={newtitle}
              onChange={(e) => {
                setnewtitle(e.target.value);
              }}
            />
            <TextField
              required
              margin="dense"
              label="التفاصيل"
              type="text"
              fullWidth
              variant="standard"
              value={newdescription}
              onChange={(e) => {
                setdescription(e.target.value);
              }}
            />
          </form>
        </DialogContent>
        <DialogActions>
          <Button onClick={ModelCloseEdit}>اغلاق</Button>
          <Button onClick={handEditclick} autoFocus>
            نعم قم بالتحديث
          </Button>
        </DialogActions>
      </Dialog>

      <Card
        className="cardpadding"
        sx={{ minWidth: 275, backgroundColor: "#2161e2", color: "white" }}
      >
        <CardContent>
          <Grid container spacing={2}>
            <Grid item xs={8} sx={{ textAlign: "right" }}>
              <Typography
                variant="h6"
                gutterBottom
                sx={{ fontSize: 20, color: "white", 
                  textDecoration: todo.isComplete ? "line-through" : "none", 
                }}
              >
                {title}
              </Typography>
              <Typography
                variant="h5"
                gutterBottom
                sx={{ fontSize: 20, color: "white" }}
              >
                {description}
              </Typography>
            </Grid>
            <Grid
              item
              xs={4}
              sx={{
                display: "flex",
                justifyContent: "space-around",
                alignItems: "center",
              }}
            >
              {/* check */}
<IconButton
  aria-label="check"
  sx={{
    color: todo.isComplete ? "#ffffff" : "#8bc34a",
    backgroundColor: todo.isComplete ? "#8bc34a" : "white",
    border: "solid #8bc34a 3px",
  }}
  onClick={handCheckclick}
>
  <CheckIcon />
</IconButton>


              {/* edit */}
              <IconButton
                aria-label="edit"
                sx={{
                  color: "#00d9ff",
                  backgroundColor: "white",
                  border: "solid #19f0ff 3px",
                }}
                onClick={modeledit}
              >
                <EditIcon />
              </IconButton>

              {/* delete */}
              <IconButton
                aria-label="delete"
                sx={{
                  color: "#ec1b1066",
                  backgroundColor: "white",
                  border: "solid #ec1b1066 3px",
                }}
                onClick={modeldelet}
              >
                <DeleteIcon />
              </IconButton>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </>
  );
}
